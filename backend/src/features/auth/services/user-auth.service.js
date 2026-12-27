import mongoose from "mongoose";
import { config } from "../../../app/config/env.js";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";
import { User } from "../../users/models/User.model.js";
import { Comment } from "../../journal/models/Comment.model.js";
import { JournalPost } from "../../journal/models/JournalPost.model.js";
import { Like } from "../../journal/models/Like.model.js";
import { parseDurationToMs } from "./cookie.service.js";
import { verifyGoogleIdToken } from "./google-auth.service.js";
import {
  signUserAccessToken,
  signUserRefreshToken,
  verifyUserRefreshToken
} from "./jwt.service.js";
import {
  createSessionRecord,
  revokeAllSubjectSessions,
  revokeSessionRecord,
  rotateSessionRecord
} from "./session.service.js";

export function formatPublicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    profileImage: user.profileImage || null,
    role: "user",
    status: user.status,
    lastLoginAt: user.lastLoginAt || null
  };
}

function getUserRefreshExpiryDate(authConfigOverride) {
  const authCfg = authConfigOverride ? { ...config.auth, ...authConfigOverride } : config.auth;
  const ms = parseDurationToMs(authCfg.userRefreshExpiresIn, 30 * 24 * 60 * 60 * 1000);
  return new Date(Date.now() + ms);
}

/**
 * Authenticates or registers a visitor using a verified Google OAuth ID token
 * and issues an isolated user JWT session.
 */
export async function loginUserWithGoogle(
  { idToken, ipAddress = "", userAgent = "" },
  deps = {}
) {
  const {
    UserModel = User,
    verifyGoogle = verifyGoogleIdToken,
    authConfig,
    sessionDeps = {}
  } = deps;

  const googleIdentity = await verifyGoogle(idToken, {
    oauthClient: deps.oauthClient,
    clientId: deps.googleClientId ?? authConfig?.googleClientId
  });

  let user = await UserModel.findOne({
    $or: [{ googleId: googleIdentity.googleId }, { email: googleIdentity.email }]
  });

  if (user) {
    if (user.isDeleted || user.status !== "active") {
      throw new AppError("User account is inactive or suspended.", 403, ERROR_CODES.FORBIDDEN);
    }

    if (!user.googleId) {
      user.googleId = googleIdentity.googleId;
    }
    if (!user.name) {
      user.name = googleIdentity.name;
    }
    if (!user.profileImage && googleIdentity.profileImage) {
      user.profileImage = googleIdentity.profileImage;
    }
    user.lastLoginAt = new Date();
    await user.save();
  } else {
    user = await UserModel.create({
      googleId: googleIdentity.googleId,
      name: googleIdentity.name,
      email: googleIdentity.email,
      profileImage: googleIdentity.profileImage,
      role: "user",
      status: "active",
      lastLoginAt: new Date()
    });
  }

  const sessionId = new mongoose.Types.ObjectId();
  const accessToken = signUserAccessToken(user, authConfig);
  const refreshToken = signUserRefreshToken(user, sessionId, authConfig);

  await createSessionRecord(
    {
      sessionId,
      subjectId: user._id,
      subjectType: "user",
      refreshToken,
      expiresAt: getUserRefreshExpiryDate(authConfig),
      ipAddress,
      userAgent
    },
    sessionDeps
  );

  return {
    user: formatPublicUser(user),
    accessToken,
    refreshToken
  };
}

/**
 * Verifies an existing user refresh token, rotates the session record, and issues fresh user tokens.
 */
export async function refreshUserSession(rawRefreshToken, deps = {}) {
  const { UserModel = User, authConfig, sessionDeps = {} } = deps;

  const decoded = verifyUserRefreshToken(rawRefreshToken, authConfig);
  if (!decoded.sid) {
    throw new AppError("Refresh token is missing session identifier.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  const user = await UserModel.findById(decoded.sub);
  if (!user) {
    throw new AppError("User account not found.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (user.isDeleted || user.status !== "active") {
    throw new AppError("User account is inactive or suspended.", 403, ERROR_CODES.FORBIDDEN);
  }

  const { tokens } = await rotateSessionRecord(
    {
      sessionId: decoded.sid,
      subjectId: user._id,
      subjectType: "user",
      rawRefreshToken,
      nextExpiresAt: getUserRefreshExpiryDate(authConfig),
      issueTokens: (sid) => ({
        accessToken: signUserAccessToken(user, authConfig),
        refreshToken: signUserRefreshToken(user, sid, authConfig)
      })
    },
    sessionDeps
  );

  return {
    user: formatPublicUser(user),
    ...tokens
  };
}

/**
 * Revokes a user refresh session when logging out.
 */
export async function logoutUserSession(rawRefreshToken, deps = {}) {
  const { authConfig, sessionDeps = {} } = deps;
  if (!rawRefreshToken) {
    return;
  }

  try {
    const decoded = verifyUserRefreshToken(rawRefreshToken, authConfig);
    if (decoded?.sid) {
      await revokeSessionRecord(
        { sessionId: decoded.sid, subjectType: "user", reason: "logout" },
        sessionDeps
      );
    }
  } catch {
    // Ignore expired or malformed refresh tokens during logout while cookies are cleared.
  }
}

/**
 * Retrieves the currently authenticated active user profile.
 */
export async function getCurrentUserProfile(userId, { UserModel = User, findUserById } = {}) {
  const user = findUserById ? await findUserById(userId) : await UserModel.findById(userId);
  if (!user || user.isDeleted || user.status !== "active") {
    throw new AppError("Authenticated user account is unavailable.", 401, ERROR_CODES.UNAUTHORIZED);
  }
  return formatPublicUser(user);
}

/** Returns the authenticated user's published journal likes and visible comments. */
export async function getUserJournalActivity(userId, deps = {}) {
  const {
    LikeModel = Like,
    CommentModel = Comment,
    JournalPostModel = JournalPost
  } = deps;
  const [likedRecords, commentRecords] = await Promise.all([
    LikeModel.find({ userId, contentType: "journal" })
      .sort({ createdAt: -1 })
      .populate({
        path: "contentId",
        model: JournalPostModel,
        select: "title slug excerpt coverImage publishedAt",
        match: { status: "published", isDeleted: false }
      })
      .lean(),
    CommentModel.find({ userId, status: "visible", isDeleted: false })
      .sort({ createdAt: -1 })
      .populate({
        path: "postId",
        select: "title slug",
        match: { status: "published", isDeleted: false }
      })
      .lean()
  ]);

  return {
    likedArticles: likedRecords
      .filter((item) => item.contentId)
      .map((item) => ({ ...item.contentId, likedAt: item.createdAt })),
    comments: commentRecords
      .filter((item) => item.postId)
      .map((item) => ({
        id: String(item._id),
        content: item.content,
        createdAt: item.createdAt,
        post: item.postId
      }))
  };
}

/** Soft-deletes a user account and revokes every active user session. */
export async function deleteCurrentUserAccount(userId, deps = {}) {
  const { UserModel = User, sessionDeps = {} } = deps;
  const deletedAt = new Date();
  const result = await UserModel.updateOne(
    { _id: userId, status: "active", isDeleted: false },
    { $set: { status: "deleted", isDeleted: true, deletedAt } }
  );
  if (!result.matchedCount) {
    throw new AppError("Authenticated user account is unavailable.", 404, ERROR_CODES.NOT_FOUND);
  }
  await revokeAllSubjectSessions(
    { subjectId: userId, subjectType: "user", reason: "account_deleted" },
    sessionDeps
  );
  return { deleted: true, deletedAt };
}
