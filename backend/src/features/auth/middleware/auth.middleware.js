import mongoose from "mongoose";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";
import { Admin } from "../../admin/models/Admin.model.js";
import { User } from "../../users/models/User.model.js";
import { AUTH_COOKIE_NAMES, parseCookies } from "../services/cookie.service.js";
import { verifyAdminAccessToken, verifyUserAccessToken } from "../services/jwt.service.js";

function extractBearerToken(authorizationHeader) {
  if (typeof authorizationHeader !== "string") {
    return null;
  }

  const [scheme, token] = authorizationHeader.trim().split(/\s+/);
  if (!scheme || scheme.toLowerCase() !== "bearer" || !token) {
    return null;
  }

  return token;
}

function extractIsolatedToken(req, cookieName) {
  const cookies = parseCookies(req.headers?.cookie);
  if (cookies[cookieName]) {
    return cookies[cookieName];
  }

  return extractBearerToken(req.headers?.authorization);
}

/**
 * Factory creating the `verifyUser` middleware with isolated User cookie/JWT verification
 * and optional active-account checks when MongoDB is connected or a lookup stub is supplied.
 */
export function createVerifyUser({
  authConfig,
  findUserById = async (id) => {
    if (mongoose.connection.readyState !== 1) {
      return null;
    }
    return User.findById(id);
  },
  enforceAccountLookup = false
} = {}) {
  return async (req, _res, next) => {
    try {
      const token = extractIsolatedToken(req, AUTH_COOKIE_NAMES.USER_ACCESS);
      if (!token) {
        throw new AppError("User authentication is required.", 401, ERROR_CODES.UNAUTHORIZED);
      }

      const decoded = verifyUserAccessToken(token, authConfig);
      if (decoded.role !== "user") {
        throw new AppError("Access restricted to registered users.", 403, ERROR_CODES.FORBIDDEN);
      }

      const shouldCheckDb = enforceAccountLookup || mongoose.connection.readyState === 1;
      if (shouldCheckDb) {
        const userRecord = await findUserById(decoded.sub);
        if (!userRecord) {
          throw new AppError("User account not found.", 401, ERROR_CODES.UNAUTHORIZED);
        }
        if (userRecord.isDeleted || userRecord.status !== "active") {
          throw new AppError("User account is inactive or suspended.", 403, ERROR_CODES.FORBIDDEN);
        }

        req.user = {
          id: String(userRecord._id || decoded.sub),
          email: userRecord.email || decoded.email,
          name: userRecord.name || decoded.name,
          profileImage: userRecord.profileImage || null,
          role: "user"
        };
      } else {
        req.user = {
          id: String(decoded.sub),
          email: decoded.email || "",
          name: decoded.name || "",
          profileImage: null,
          role: "user"
        };
      }

      req.auth = { id: req.user.id, role: "user" };
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

/**
 * Factory creating the `verifyAdmin` middleware with isolated Admin cookie/JWT verification
 * and role/status enforcement. Regular user tokens are strictly rejected.
 */
export function createVerifyAdmin({
  authConfig,
  findAdminById = async (id) => {
    if (mongoose.connection.readyState !== 1) {
      return null;
    }
    return Admin.findById(id);
  },
  enforceAccountLookup = false
} = {}) {
  return async (req, _res, next) => {
    try {
      const token = extractIsolatedToken(req, AUTH_COOKIE_NAMES.ADMIN_ACCESS);
      if (!token) {
        throw new AppError(
          "Administrator authentication is required.",
          401,
          ERROR_CODES.UNAUTHORIZED
        );
      }

      const decoded = verifyAdminAccessToken(token, authConfig);
      if (decoded.role !== "admin") {
        throw new AppError(
          "Forbidden: administrator privileges required.",
          403,
          ERROR_CODES.FORBIDDEN
        );
      }

      const shouldCheckDb = enforceAccountLookup || mongoose.connection.readyState === 1;
      if (shouldCheckDb) {
        const adminRecord = await findAdminById(decoded.sub);
        if (!adminRecord || adminRecord.isDeleted) {
          throw new AppError("Administrator account not found.", 401, ERROR_CODES.UNAUTHORIZED);
        }
        if (adminRecord.status !== "active") {
          throw new AppError("Administrator account is disabled.", 403, ERROR_CODES.FORBIDDEN);
        }

        req.admin = {
          id: String(adminRecord._id || decoded.sub),
          username: adminRecord.username || decoded.username,
          email: adminRecord.email || "",
          name: adminRecord.name || "Admin",
          permissions: Array.isArray(adminRecord.permissions) ? adminRecord.permissions : ["*"],
          role: "admin"
        };
      } else {
        req.admin = {
          id: String(decoded.sub),
          username: decoded.username || "",
          email: "",
          name: "Admin",
          permissions: Array.isArray(decoded.permissions) ? decoded.permissions : ["*"],
          role: "admin"
        };
      }

      req.auth = { id: req.admin.id, role: "admin" };
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

/**
 * Attaches `req.user` when a valid user token is present, otherwise sets `req.user = null`
 * for public endpoints with optional personalized state.
 */
export function createOptionalVerifyUser({ authConfig } = {}) {
  return (req, _res, next) => {
    const token = extractIsolatedToken(req, AUTH_COOKIE_NAMES.USER_ACCESS);
    if (!token) {
      req.user = null;
      return next();
    }

    try {
      const decoded = verifyUserAccessToken(token, authConfig);
      req.user = {
        id: String(decoded.sub),
        email: decoded.email || "",
        name: decoded.name || "",
        role: "user"
      };
    } catch {
      req.user = null;
    }

    return next();
  };
}

/**
 * Enforces fine-grained Admin permission claims after `verifyAdmin`.
 */
export function requireAdminPermissions(requiredPermissions = []) {
  return (req, _res, next) => {
    if (!req.admin || req.admin.role !== "admin") {
      return next(
        new AppError("Administrator authentication is required.", 401, ERROR_CODES.UNAUTHORIZED)
      );
    }

    const granted = Array.isArray(req.admin.permissions) ? req.admin.permissions : [];
    if (granted.includes("*")) {
      return next();
    }

    const missing = requiredPermissions.filter((perm) => !granted.includes(perm));
    if (missing.length > 0) {
      return next(
        new AppError(
          "Forbidden: insufficient administrator permissions.",
          403,
          ERROR_CODES.FORBIDDEN
        )
      );
    }

    return next();
  };
}

export const verifyUser = createVerifyUser();
export const verifyAdmin = createVerifyAdmin();
export const optionalVerifyUser = createOptionalVerifyUser();
