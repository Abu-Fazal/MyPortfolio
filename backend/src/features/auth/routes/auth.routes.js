import { Router } from "express";
import { ensureDatabaseConnection } from "../../../app/database/connection.js";
import { createRateLimiter } from "../../../app/middleware/rate-limit.middleware.js";
import { noStoreCacheMiddleware } from "../../../app/middleware/security-headers.middleware.js";
import { validate } from "../../../app/middleware/validate.middleware.js";
import { createUserAuthController } from "../controllers/auth.controller.js";
import { createVerifyUser } from "../middleware/auth.middleware.js";
import { googleLoginSchema, profileImageUpdateSchema } from "../validators/auth.validator.js";

/**
 * Creates the regular user authentication router (`/api/auth`).
 */
export function createAuthRouter(deps = {}) {
  const router = Router();
  const controller = createUserAuthController(deps);
  const ensureDb = deps.ensureDbMiddleware || ensureDatabaseConnection;
  const verifyUserMiddleware =
    deps.verifyUserMiddleware ||
    createVerifyUser({
      authConfig: deps.authConfig,
      enforceAccountLookup: Boolean(deps.findUserById),
      findUserById: deps.findUserById
    });
  const googleRateLimiter =
    deps.googleRateLimiter ||
    createRateLimiter({
      prefix: "google-auth",
      limit: 10,
      windowMs: 15 * 60 * 1000,
      message: "Too many Google authentication attempts. Try again later."
    });
  const profileImageRateLimiter =
    deps.profileImageRateLimiter ||
    createRateLimiter({
      prefix: "user-profile-image",
      limit: 10,
      windowMs: 15 * 60 * 1000,
      message: "Too many profile photo upload attempts. Try again later."
    });

  router.use(noStoreCacheMiddleware);

  router.post(
    "/google",
    googleRateLimiter,
    validate({ body: googleLoginSchema }),
    ensureDb,
    controller.googleLogin
  );

  router.post("/refresh", ensureDb, controller.refresh);
  router.post("/logout", ensureDb, controller.logout);
  router.get("/me", verifyUserMiddleware, ensureDb, controller.me);
  router.get("/me/activity", verifyUserMiddleware, ensureDb, controller.activity);
  router.post(
    "/profile-image/signature",
    profileImageRateLimiter,
    verifyUserMiddleware,
    ensureDb,
    controller.profileImageSignature
  );
  router.put(
    "/me/profile-image",
    profileImageRateLimiter,
    verifyUserMiddleware,
    ensureDb,
    validate({ body: profileImageUpdateSchema }),
    controller.updateProfileImage
  );
  router.delete("/me", verifyUserMiddleware, ensureDb, controller.deleteAccount);

  return router;
}

export default createAuthRouter;
