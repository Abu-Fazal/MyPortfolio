import { sendSuccess } from "../../../shared/utils/api-response.js";
import {
  AUTH_COOKIE_NAMES,
  clearUserAuthCookies,
  parseCookies,
  setUserAuthCookies
} from "../services/cookie.service.js";
import {
  getCurrentUserProfile,
  getUserJournalActivity,
  deleteCurrentUserAccount,
  loginUserWithGoogle,
  logoutUserSession,
  refreshUserSession,
  createUserProfileImageUploadSignature,
  updateCurrentUserProfileImage
} from "../services/user-auth.service.js";

function extractUserRefreshCookie(req) {
  const cookies = parseCookies(req.headers?.cookie);
  return cookies[AUTH_COOKIE_NAMES.USER_REFRESH] || "";
}

export function createUserAuthController(deps = {}) {
  return {
    async googleLogin(req, res) {
      const result = await loginUserWithGoogle(
        {
          idToken: req.body.idToken,
          ipAddress: req.ip || "",
          userAgent: req.headers["user-agent"] || ""
        },
        deps
      );

      setUserAuthCookies(
        res,
        { accessToken: result.accessToken, refreshToken: result.refreshToken },
        { authConfig: deps.authConfig }
      );

      return sendSuccess(res, {
        statusCode: 200,
        message: "Google authentication successful",
        data: {
          user: result.user,
          accessToken: result.accessToken
        }
      });
    },

    async refresh(req, res) {
      const rawRefreshToken = extractUserRefreshCookie(req);
      const result = await refreshUserSession(rawRefreshToken, deps);

      setUserAuthCookies(
        res,
        { accessToken: result.accessToken, refreshToken: result.refreshToken },
        { authConfig: deps.authConfig }
      );

      return sendSuccess(res, {
        statusCode: 200,
        message: "User session refreshed successfully",
        data: {
          user: result.user,
          accessToken: result.accessToken
        }
      });
    },

    async logout(req, res) {
      const rawRefreshToken = extractUserRefreshCookie(req);
      await logoutUserSession(rawRefreshToken, deps);
      clearUserAuthCookies(res);

      return sendSuccess(res, {
        statusCode: 200,
        message: "User logged out successfully",
        data: null
      });
    },

    async me(req, res) {
      const user = deps.skipProfileReload
        ? req.user
        : await getCurrentUserProfile(req.user.id, deps);

      return sendSuccess(res, {
        statusCode: 200,
        message: "Authenticated user retrieved successfully",
        data: { user }
      });
    },

    async activity(req, res) {
      const activity = await getUserJournalActivity(req.user.id, deps);
      return sendSuccess(res, {
        message: "User journal activity retrieved successfully",
        data: activity
      });
    },

    async profileImageSignature(req, res) {
      const signature = createUserProfileImageUploadSignature(req.user.id, deps);
      return sendSuccess(res, {
        message: "Profile photo upload authorized",
        data: signature
      });
    },

    async updateProfileImage(req, res) {
      const user = await updateCurrentUserProfileImage(req.user.id, req.body.publicId, deps);
      return sendSuccess(res, {
        message: "Profile photo updated successfully",
        data: { user }
      });
    },

    async deleteAccount(req, res) {
      const result = await deleteCurrentUserAccount(req.user.id, deps);
      clearUserAuthCookies(res);
      return sendSuccess(res, {
        message: "User account deleted successfully",
        data: result
      });
    }
  };
}
