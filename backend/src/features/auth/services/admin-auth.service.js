import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { config } from "../../../app/config/env.js";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";
import { Admin } from "../../admin/models/Admin.model.js";
import { parseDurationToMs } from "./cookie.service.js";
import {
  signAdminAccessToken,
  signAdminRefreshToken,
  verifyAdminRefreshToken
} from "./jwt.service.js";
import {
  createSessionRecord,
  revokeSessionRecord,
  rotateSessionRecord
} from "./session.service.js";

// Valid bcrypt cost-12 hash used strictly for timing-equalization when an admin username is unknown.
const DUMMY_BCRYPT_HASH = "$2b$12$8vbq4WJ6qeBD/UoSonQSK.mdgJ1S71eZ0jVmChyS/tL/YzzwYl1FO";

export function formatAdminProfile(admin) {
  return {
    id: String(admin._id),
    username: admin.username,
    email: admin.email,
    name: admin.name,
    role: "admin",
    permissions: Array.isArray(admin.permissions) ? admin.permissions : ["*"],
    status: admin.status,
    lastLoginAt: admin.lastLoginAt || null
  };
}

function getAdminRefreshExpiryDate(authConfigOverride) {
  const authCfg = authConfigOverride ? { ...config.auth, ...authConfigOverride } : config.auth;
  const ms = parseDurationToMs(authCfg.adminRefreshExpiresIn, 24 * 60 * 60 * 1000);
  return new Date(Date.now() + ms);
}

/**
 * Hashes an administrator password using bcryptjs with the configured cost factor (12).
 */
export async function hashAdminPassword(
  plainPassword,
  saltRounds = config.auth.bcryptSaltRounds
) {
  if (typeof plainPassword !== "string" || plainPassword.length < 8) {
    throw new AppError(
      "Admin password must be at least 8 characters long.",
      400,
      ERROR_CODES.VALIDATION_ERROR
    );
  }
  return bcrypt.hash(plainPassword, saltRounds);
}

/**
 * Verifies a plaintext password against a stored bcryptjs hash.
 */
export async function verifyAdminPassword(plainPassword, passwordHash) {
  if (
    typeof plainPassword !== "string" ||
    !plainPassword ||
    typeof passwordHash !== "string" ||
    !passwordHash
  ) {
    return false;
  }
  return bcrypt.compare(plainPassword, passwordHash);
}

function isBcryptHash(value) {
  return typeof value === "string" && /^\$2[aby]\$\d\d\$/.test(value);
}

async function getBootstrapPasswordHash(username, password) {
  const bootstrapUsername = String(config.auth.adminBootstrapUsername || "").trim().toLowerCase();
  const configuredPassword = config.auth.adminBootstrapPassword;
  if (!bootstrapUsername || username !== bootstrapUsername || !configuredPassword) return null;

  if (isBcryptHash(configuredPassword)) {
    return (await verifyAdminPassword(password, configuredPassword)) ? configuredPassword : null;
  }
  if (password !== configuredPassword) return null;
  return bcrypt.hash(password, config.auth.bcryptSaltRounds);
}

/**
 * Authenticates the sole Administrator via Admin ID/Username and bcrypt password
 * and issues isolated admin JWT tokens and server-side session state.
 */
export async function loginAdmin(
  { username, password, ipAddress = "", userAgent = "" },
  deps = {}
) {
  const { AdminModel = Admin, authConfig, sessionDeps = {} } = deps;

  const normalizedUsername = String(username || "").trim().toLowerCase();
  if (!normalizedUsername || !password) {
    throw new AppError("Admin username and password are required.", 400, ERROR_CODES.BAD_REQUEST);
  }

  const activeAdminFilter = {
    $or: [
      { isDeleted: false },
      // Older admin documents may predate the soft-delete field.
      { isDeleted: { $exists: false } }
    ]
  };
  const findAdminByLogin = async () => {
    const byUsername = await AdminModel.findOne({
      username: normalizedUsername,
      ...activeAdminFilter
    }).select("+passwordHash");
    if (byUsername) return byUsername;
    // Accept the configured admin email in the login field as well as its username.
    return AdminModel.findOne({
      email: normalizedUsername,
      ...activeAdminFilter
    }).select("+passwordHash");
  };

  let admin = await findAdminByLogin();

  if (!admin) {
    const bootstrapHash = await getBootstrapPasswordHash(normalizedUsername, password);
    if (!bootstrapHash) {
      // Perform dummy bcrypt work to mitigate username-enumeration timing differences.
      await verifyAdminPassword(password, DUMMY_BCRYPT_HASH);
      throw new AppError("Invalid admin credentials.", 401, ERROR_CODES.UNAUTHORIZED);
    }

    const bootstrapEmail = normalizedUsername.includes("@")
      ? normalizedUsername
      : String(config.auth.adminNotificationEmail || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bootstrapEmail)) {
      throw new AppError("Admin bootstrap email is not configured.", 503, ERROR_CODES.SERVICE_UNAVAILABLE);
    }

    try {
      admin = await AdminModel.create({
        username: normalizedUsername,
        email: bootstrapEmail,
        name: "Abu Fazal",
        passwordHash: bootstrapHash,
        status: "active",
        permissions: ["*"]
      });
    } catch (createError) {
      // Another request may have initialized the same bootstrap account first.
      if (createError?.code !== 11000) throw createError;
      admin = await findAdminByLogin();
      if (!admin) throw createError;
    }
  }

  const isValidPassword = await verifyAdminPassword(password, admin.passwordHash);
  if (!isValidPassword) {
    const bootstrapHash = await getBootstrapPasswordHash(normalizedUsername, password);
    if (!bootstrapHash) {
      throw new AppError("Invalid admin credentials.", 401, ERROR_CODES.UNAUTHORIZED);
    }
    // Repair a stale or manually replaced database hash only after the configured
    // bootstrap credential has been verified for this exact admin username.
    admin.passwordHash = bootstrapHash;
    await admin.save();
  }

  if (admin.status !== "active") {
    throw new AppError("Admin account is disabled.", 403, ERROR_CODES.FORBIDDEN);
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const sessionId = new mongoose.Types.ObjectId();
  const accessToken = signAdminAccessToken(admin, authConfig);
  const refreshToken = signAdminRefreshToken(admin, sessionId, authConfig);

  await createSessionRecord(
    {
      sessionId,
      subjectId: admin._id,
      subjectType: "admin",
      refreshToken,
      expiresAt: getAdminRefreshExpiryDate(authConfig),
      ipAddress,
      userAgent
    },
    sessionDeps
  );

  return {
    admin: formatAdminProfile(admin),
    accessToken,
    refreshToken
  };
}

/**
 * Verifies an admin refresh token, rotates the session record, and issues fresh admin tokens.
 */
export async function refreshAdminSession(rawRefreshToken, deps = {}) {
  const { AdminModel = Admin, authConfig, sessionDeps = {} } = deps;

  const decoded = verifyAdminRefreshToken(rawRefreshToken, authConfig);
  if (!decoded.sid) {
    throw new AppError("Refresh token is missing session identifier.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  const admin = await AdminModel.findById(decoded.sub);
  if (!admin || admin.isDeleted) {
    throw new AppError("Admin account not found.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (admin.status !== "active") {
    throw new AppError("Admin account is disabled.", 403, ERROR_CODES.FORBIDDEN);
  }

  const { tokens } = await rotateSessionRecord(
    {
      sessionId: decoded.sid,
      subjectId: admin._id,
      subjectType: "admin",
      rawRefreshToken,
      nextExpiresAt: getAdminRefreshExpiryDate(authConfig),
      issueTokens: (sid) => ({
        accessToken: signAdminAccessToken(admin, authConfig),
        refreshToken: signAdminRefreshToken(admin, sid, authConfig)
      })
    },
    sessionDeps
  );

  return {
    admin: formatAdminProfile(admin),
    ...tokens
  };
}

/**
 * Revokes an admin refresh session when logging out.
 */
export async function logoutAdminSession(rawRefreshToken, deps = {}) {
  const { authConfig, sessionDeps = {} } = deps;
  if (!rawRefreshToken) {
    return;
  }

  try {
    const decoded = verifyAdminRefreshToken(rawRefreshToken, authConfig);
    if (decoded?.sid) {
      await revokeSessionRecord(
        { sessionId: decoded.sid, subjectType: "admin", reason: "logout" },
        sessionDeps
      );
    }
  } catch {
    // Ignore expired or malformed refresh tokens during logout while cookies are cleared.
  }
}

/**
 * Retrieves the currently authenticated active administrator profile.
 */
export async function getCurrentAdminProfile(adminId, { AdminModel = Admin, findAdminById } = {}) {
  const admin = findAdminById ? await findAdminById(adminId) : await AdminModel.findById(adminId);
  if (!admin || admin.isDeleted || admin.status !== "active") {
    throw new AppError("Authenticated admin account is unavailable.", 401, ERROR_CODES.UNAUTHORIZED);
  }
  return formatAdminProfile(admin);
}
