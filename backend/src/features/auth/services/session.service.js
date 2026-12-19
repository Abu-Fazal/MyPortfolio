import crypto from "node:crypto";
import mongoose from "mongoose";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";
import { AuthSession } from "../models/AuthSession.model.js";

/**
 * Computes an irreversible SHA-256 hex digest of a refresh token so raw tokens are never persisted.
 */
export function hashToken(rawToken) {
  return crypto.createHash("sha256").update(String(rawToken)).digest("hex");
}

/**
 * Compares two hex digests in constant time.
 */
export function timingSafeHashEquals(hashA, hashB) {
  if (typeof hashA !== "string" || typeof hashB !== "string") {
    return false;
  }

  const bufA = Buffer.from(hashA, "utf8");
  const bufB = Buffer.from(hashB, "utf8");
  if (bufA.length !== bufB.length) {
    return false;
  }

  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Allocates a session ObjectId and persists its hashed refresh token metadata.
 */
export async function createSessionRecord(
  {
    sessionId = new mongoose.Types.ObjectId(),
    subjectId,
    subjectType,
    refreshToken,
    expiresAt,
    ipAddress = "",
    userAgent = ""
  },
  { AuthSessionModel = AuthSession } = {}
) {
  return AuthSessionModel.create({
    _id: sessionId,
    subjectId,
    subjectType,
    refreshTokenHash: hashToken(refreshToken),
    expiresAt,
    ipAddress: String(ipAddress).slice(0, 64),
    userAgent: String(userAgent).slice(0, 300)
  });
}

/**
 * Validates the current refresh token against the stored hash, detects token reuse,
 * and rotates the session to a new hashed refresh token.
 */
export async function rotateSessionRecord(
  { sessionId, subjectId, subjectType, rawRefreshToken, issueTokens, nextExpiresAt },
  { AuthSessionModel = AuthSession } = {}
) {
  const session = await AuthSessionModel.findById(sessionId).select("+refreshTokenHash");

  if (
    !session ||
    session.subjectType !== subjectType ||
    String(session.subjectId) !== String(subjectId)
  ) {
    throw new AppError("Refresh session is invalid or not found.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (session.isRevoked) {
    throw new AppError("Refresh session has been revoked.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (session.expiresAt && session.expiresAt.getTime() <= Date.now()) {
    session.isRevoked = true;
    session.revokedAt = new Date();
    session.revokedReason = "expired";
    await session.save();
    throw new AppError("Refresh session has expired.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  const incomingHash = hashToken(rawRefreshToken);
  if (!timingSafeHashEquals(session.refreshTokenHash, incomingHash)) {
    // Token reuse / replay attempt detected: revoke entire session immediately.
    session.isRevoked = true;
    session.revokedAt = new Date();
    session.revokedReason = "refresh_token_reuse_detected";
    await session.save();
    throw new AppError(
      "Refresh token reuse detected. Session has been revoked.",
      401,
      ERROR_CODES.UNAUTHORIZED
    );
  }

  const tokens = await issueTokens(session._id);
  session.refreshTokenHash = hashToken(tokens.refreshToken);
  session.lastRefreshedAt = new Date();
  session.expiresAt = nextExpiresAt;
  await session.save();

  return { tokens, session };
}

/**
 * Revokes a single active session record.
 */
export async function revokeSessionRecord(
  { sessionId, subjectType, reason = "logout" },
  { AuthSessionModel = AuthSession } = {}
) {
  if (!sessionId) {
    return null;
  }

  return AuthSessionModel.findOneAndUpdate(
    { _id: sessionId, subjectType, isRevoked: false },
    {
      $set: {
        isRevoked: true,
        revokedAt: new Date(),
        revokedReason: reason
      }
    },
    { new: true }
  );
}

/**
 * Revokes all active sessions belonging to a User or Admin (e.g., password reset or account lock).
 */
export async function revokeAllSubjectSessions(
  { subjectId, subjectType, reason = "security_reset" },
  { AuthSessionModel = AuthSession } = {}
) {
  return AuthSessionModel.updateMany(
    { subjectId, subjectType, isRevoked: false },
    {
      $set: {
        isRevoked: true,
        revokedAt: new Date(),
        revokedReason: reason
      }
    }
  );
}
