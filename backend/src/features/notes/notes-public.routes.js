import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { Note } from "../notes/models/Note.model.js";
import { createPublicResourceController } from "../resources/public-resource.controller.js";
import { listNotesQuerySchema, noteSlugSchema } from "./notes-public.validator.js";

export function createNotesPublicRouter() {
  const router = Router();
  const controller = createPublicResourceController({ model: Note, contentField: "contentHtml" });

  router.use(noStoreCacheMiddleware);

  router.get(
    "/",
    validate({ query: listNotesQuerySchema }),
    ensureDatabaseConnection,
    controller.list
  );
  router.get(
    "/:slug",
    validate({ params: noteSlugSchema }),
    ensureDatabaseConnection,
    controller.getBySlug
  );
  router.get(
    "/:slug/read",
    validate({ params: noteSlugSchema }),
    ensureDatabaseConnection,
    controller.read
  );
  router.get(
    "/:slug/download",
    validate({ params: noteSlugSchema }),
    ensureDatabaseConnection,
    controller.download
  );

  return router;
}

export default createNotesPublicRouter;