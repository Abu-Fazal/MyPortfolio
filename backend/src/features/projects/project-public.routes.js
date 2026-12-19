import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { projectSlugSchema, listProjectsQuerySchema } from "./project-public.validator.js";
import { createPublicProjectController } from "./project-public.controller.js";

export function createPublicProjectRouter() {
  const router = Router();
  const controller = createPublicProjectController();

  router.use(noStoreCacheMiddleware);

  router.get("/", validate({ query: listProjectsQuerySchema }), ensureDatabaseConnection, controller.list);
  router.get(
    "/:slug",
    validate({ params: projectSlugSchema }),
    ensureDatabaseConnection,
    controller.getBySlug
  );

  return router;
}

export default createPublicProjectRouter;
