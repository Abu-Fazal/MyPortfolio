import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { issueReportLimiter } from "../../app/middleware/rate-limit.middleware.js";
import { optionalVerifyUser } from "../auth/middleware/auth.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { createIssueReportSchema } from "./issue-reports.validator.js";
import { createIssueReportController } from "./issue-reports.controller.js";

export function createIssueReportRouter() {
  const router = Router();
  const controller = createIssueReportController();

  router.use(noStoreCacheMiddleware);

  router.post(
    "/",
    optionalVerifyUser,
    issueReportLimiter,
    validate({ body: createIssueReportSchema }),
    ensureDatabaseConnection,
    controller.create
  );

  return router;
}

export default createIssueReportRouter;