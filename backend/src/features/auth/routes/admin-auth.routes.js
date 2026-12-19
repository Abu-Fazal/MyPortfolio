import { Router } from "express";
import { ensureDatabaseConnection } from "../../../app/database/connection.js";
import { createRateLimiter } from "../../../app/middleware/rate-limit.middleware.js";
import { noStoreCacheMiddleware } from "../../../app/middleware/security-headers.middleware.js";
import { validate } from "../../../app/middleware/validate.middleware.js";
import { createAdminAuthController } from "../controllers/admin-auth.controller.js";
import { createVerifyAdmin } from "../middleware/auth.middleware.js";
import { adminLoginSchema } from "../validators/auth.validator.js";

/**
 * Creates the isolated administrator authentication router (`/api/admin/auth`).
 */
export function createAdminAuthRouter(deps = {}) {
  const router = Router();
  const controller = createAdminAuthController(deps);
  const ensureDb = deps.ensureDbMiddleware || ensureDatabaseConnection;
  const verifyAdminMiddleware =
    deps.verifyAdminMiddleware ||
    createVerifyAdmin({
      authConfig: deps.authConfig,
      enforceAccountLookup: Boolean(deps.findAdminById),
      findAdminById: deps.findAdminById
    });
  const loginRateLimiter =
    deps.adminLoginRateLimiter ||
    createRateLimiter({
      prefix: "admin-login",
      limit: 5,
      windowMs: 15 * 60 * 1000,
      message: "Too many login attempts. Try again later."
    });

  router.use(noStoreCacheMiddleware);

  router.post(
    "/login",
    loginRateLimiter,
    validate({ body: adminLoginSchema }),
    ensureDb,
    controller.login
  );

  router.post("/refresh", ensureDb, controller.refresh);
  router.post("/logout", ensureDb, controller.logout);
  router.get("/me", verifyAdminMiddleware, ensureDb, controller.me);

  return router;
}

export default createAdminAuthRouter;
