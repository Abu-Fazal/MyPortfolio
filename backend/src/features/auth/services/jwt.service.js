import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { config } from "../../../app/config/env.js";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";

export const TOKEN_ROLES = Object.freeze({
  USER: "user",
  ADMIN: "admin"
});

export const TOKEN_TYPES = Object.freeze({
  ACCESS: "access",
  REFRESH: "refresh"
});

function resolveAuthConfig(authConfigOverride) {
  return authConfigOverride ? { ...config.auth, ...authConfigOverride } : config.auth;
}

function assertRoleSecretIsolation(authCfg) {
  if (
    authCfg.userAccessSecret &&
    authCfg.adminAccessSecret &&
    authCfg.userAccessSecret === authCfg.adminAccessSecret
  ) {
    throw new AppError(
      "JWT secret configuration error: user and admin secrets must be distinct.",
      500,
      ERROR_CODES.INTERNAL_ERROR
    );
  }
}

function getTokenPolicy(role, tokenType, authCfg) {
  assertRoleSecretIsolation(authCfg);

  const isAdmin = role === TOKEN_ROLES.ADMIN;
  const isRefresh = tokenType === TOKEN_TYPES.REFRESH;

  const secret = isAdmin
    ? isRefresh
      ? authCfg.adminRefreshSecret
      : authCfg.adminAccessSecret
    : isRefresh
      ? authCfg.userRefreshSecret
      : authCfg.userAccessSecret;

  const expiresIn = isAdmin
    ? isRefresh
      ? authCfg.adminRefreshExpiresIn
      : authCfg.adminAccessExpiresIn
    : isRefresh
      ? authCfg.userRefreshExpiresIn
      : authCfg.userAccessExpiresIn;

  const audience = isAdmin ? authCfg.adminAudience : authCfg.userAudience;

  if (!secret || !secret.trim()) {
    throw new AppError(
      `Authentication secret is not configured for ${role} ${tokenType} tokens.`,
      500,
      ERROR_CODES.INTERNAL_ERROR
    );
  }

  return {
    secret,
    expiresIn,
    audience,
    issuer: authCfg.issuer
  };
}

function signToken({ subjectId, role, tokenType, claims = {} }, authConfigOverride) {
  if (!subjectId) {
    throw new AppError("Token subject identifier is required.", 500, ERROR_CODES.INTERNAL_ERROR);
  }

  const authCfg = resolveAuthConfig(authConfigOverride);
  const policy = getTokenPolicy(role, tokenType, authCfg);

  const payload = {
    ...claims,
    role,
    tokenType
  };

  return jwt.sign(payload, policy.secret, {
    subject: String(subjectId),
    audience: policy.audience,
    issuer: policy.issuer,
    expiresIn: policy.expiresIn,
    jwtid: claims.jti || crypto.randomUUID()
  });
}

function verifyToken(token, { expectedRole, expectedType }, authConfigOverride) {
  if (!token || typeof token !== "string") {
    throw new AppError("Authentication token is required.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  const authCfg = resolveAuthConfig(authConfigOverride);
  const policy = getTokenPolicy(expectedRole, expectedType, authCfg);

  let decoded;
  try {
    decoded = jwt.verify(token, policy.secret, {
      audience: policy.audience,
      issuer: policy.issuer
    });
  } catch (error) {
    if (error?.name === "TokenExpiredError") {
      throw new AppError("Authentication token has expired.", 401, ERROR_CODES.UNAUTHORIZED);
    }
    throw new AppError("Invalid authentication token.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (
    !decoded ||
    typeof decoded !== "object" ||
    decoded.role !== expectedRole ||
    decoded.tokenType !== expectedType ||
    !decoded.sub
  ) {
    throw new AppError("Token role or claim validation failed.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  return decoded;
}

export function signUserAccessToken(user, authConfigOverride) {
  return signToken(
    {
      subjectId: user._id || user.id,
      role: TOKEN_ROLES.USER,
      tokenType: TOKEN_TYPES.ACCESS,
      claims: {
        email: user.email,
        name: user.name
      }
    },
    authConfigOverride
  );
}

export function signUserRefreshToken(user, sessionId, authConfigOverride) {
  return signToken(
    {
      subjectId: user._id || user.id,
      role: TOKEN_ROLES.USER,
      tokenType: TOKEN_TYPES.REFRESH,
      claims: {
        sid: String(sessionId)
      }
    },
    authConfigOverride
  );
}

export function signAdminAccessToken(admin, authConfigOverride) {
  return signToken(
    {
      subjectId: admin._id || admin.id,
      role: TOKEN_ROLES.ADMIN,
      tokenType: TOKEN_TYPES.ACCESS,
      claims: {
        username: admin.username,
        permissions: Array.isArray(admin.permissions) ? admin.permissions : ["*"]
      }
    },
    authConfigOverride
  );
}

export function signAdminRefreshToken(admin, sessionId, authConfigOverride) {
  return signToken(
    {
      subjectId: admin._id || admin.id,
      role: TOKEN_ROLES.ADMIN,
      tokenType: TOKEN_TYPES.REFRESH,
      claims: {
        sid: String(sessionId)
      }
    },
    authConfigOverride
  );
}

export function verifyUserAccessToken(token, authConfigOverride) {
  return verifyToken(
    token,
    { expectedRole: TOKEN_ROLES.USER, expectedType: TOKEN_TYPES.ACCESS },
    authConfigOverride
  );
}

export function verifyUserRefreshToken(token, authConfigOverride) {
  return verifyToken(
    token,
    { expectedRole: TOKEN_ROLES.USER, expectedType: TOKEN_TYPES.REFRESH },
    authConfigOverride
  );
}

export function verifyAdminAccessToken(token, authConfigOverride) {
  return verifyToken(
    token,
    { expectedRole: TOKEN_ROLES.ADMIN, expectedType: TOKEN_TYPES.ACCESS },
    authConfigOverride
  );
}

export function verifyAdminRefreshToken(token, authConfigOverride) {
  return verifyToken(
    token,
    { expectedRole: TOKEN_ROLES.ADMIN, expectedType: TOKEN_TYPES.REFRESH },
    authConfigOverride
  );
}
