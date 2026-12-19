import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { enquiryLimiter } from "../../app/middleware/rate-limit.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { createEnquirySchema } from "./enquiries.validator.js";
import { createEnquiryController } from "./enquiries.controller.js";

export function createEnquiryRouter() {
  const router = Router();
  const controller = createEnquiryController();

  router.use(noStoreCacheMiddleware);

  router.post(
    "/",
    enquiryLimiter,
    validate({ body: createEnquirySchema }),
    ensureDatabaseConnection,
    controller.create
  );

  return router;
}

export default createEnquiryRouter;
