import { sendSuccess } from "../../../shared/utils/api-response.js";
import {
  getCurrentAdminProfile,
  loginAdmin,
  logoutAdminSession,
  refreshAdminSession
} from "../services/admin-auth.service.js";
import {
  AUTH_COOKIE_NAMES,
  clearAdminAuthCookies,
  parseCookies,
  setAdminAuthCookies
} from "../services/cookie.service.js";

function extractAdminRefreshCookie(req) {
  const cookies = parseCookies(req.headers?.cookie);
  return cookies[AUTH_COOKIE_NAMES.ADMIN_REFRESH] || "";
}

export function createAdminAuthController(deps = {}) {
  return {
    async login(req, res) {
      const result = await loginAdmin(
        {
          username: req.body.username,
          password: req.body.password,
          ipAddress: req.ip || "",
          userAgent: req.headers["user-agent"] || ""
        },
        deps
      );

      setAdminAuthCookies(
        res,
        { accessToken: result.accessToken, refreshToken: result.refreshToken },
        { authConfig: deps.authConfig }
      );

      return sendSuccess(res, {
        statusCode: 200,
        message: "Administrator login successful",
        data: {
          admin: result.admin,
          accessToken: result.accessToken
        }
      });
    },

    async refresh(req, res) {
      const rawRefreshToken = extractAdminRefreshCookie(req);
      const result = await refreshAdminSession(rawRefreshToken, deps);

      setAdminAuthCookies(
        res,
        { accessToken: result.accessToken, refreshToken: result.refreshToken },
        { authConfig: deps.authConfig }
      );

      return sendSuccess(res, {
        statusCode: 200,
        message: "Administrator session refreshed successfully",
        data: {
          admin: result.admin,
          accessToken: result.accessToken
        }
      });
    },

    async logout(req, res) {
      const rawRefreshToken = extractAdminRefreshCookie(req);
      await logoutAdminSession(rawRefreshToken, deps);
      clearAdminAuthCookies(res);

      return sendSuccess(res, {
        statusCode: 200,
        message: "Administrator logged out successfully",
        data: null
      });
    },

    async me(req, res) {
      const admin = deps.skipProfileReload
        ? req.admin
        : await getCurrentAdminProfile(req.admin.id, deps);

      return sendSuccess(res, {
        statusCode: 200,
        message: "Administrator profile retrieved successfully",
        data: { admin }
      });
    }
  };
}
