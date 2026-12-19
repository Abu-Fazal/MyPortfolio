import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import {
  journalSlugSchema,
  listCategoriesQuerySchema,
  listJournalQuerySchema
} from "./journal-public.validator.js";
import { createPublicJournalController } from "./journal-public.controller.js";
import { Category } from "./models/Category.model.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

export function createPublicJournalRouter() {
  const router = Router();
  const controller = createPublicJournalController();

  router.use(noStoreCacheMiddleware);

  router.get("/", validate({ query: listJournalQuerySchema }), ensureDatabaseConnection, controller.list);
  router.get(
    "/:slug",
    validate({ params: journalSlugSchema }),
    ensureDatabaseConnection,
    controller.getBySlug
  );

  return router;
}

export function createPublicCategoryRouter() {
  const router = Router();

  router.use(noStoreCacheMiddleware);

  router.get(
    "/",
    validate({ query: listCategoriesQuerySchema }),
    ensureDatabaseConnection,
    async (req, res, next) => {
      try {
        const { scope, active } = req.query || {};
        const filter = { isDeleted: false };
        if (scope) filter.scope = scope;
        filter.isActive = active !== "false";

        const items = await Category.find(filter)
          .sort({ sortOrder: 1, name: 1 })
          .lean();

        return sendSuccess(res, { data: { items } });
      } catch (error) {
        return next(error);
      }
    }
  );

  return router;
}

export default createPublicJournalRouter;
