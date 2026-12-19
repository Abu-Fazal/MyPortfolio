import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { Book } from "./models/Book.model.js";
import { createPublicResourceController } from "../resources/public-resource.controller.js";
import { bookSlugSchema, listBooksQuerySchema } from "./books-public.validator.js";

export function createBooksPublicRouter() {
  const router = Router();
  const controller = createPublicResourceController({ model: Book });

  router.use(noStoreCacheMiddleware);

  router.get(
    "/",
    validate({ query: listBooksQuerySchema }),
    ensureDatabaseConnection,
    controller.list
  );
  router.get(
    "/:slug",
    validate({ params: bookSlugSchema }),
    ensureDatabaseConnection,
    controller.getBySlug
  );
  router.get(
    "/:slug/read",
    validate({ params: bookSlugSchema }),
    ensureDatabaseConnection,
    controller.read
  );
  router.get(
    "/:slug/download",
    validate({ params: bookSlugSchema }),
    ensureDatabaseConnection,
    controller.download
  );

  return router;
}

export default createBooksPublicRouter;