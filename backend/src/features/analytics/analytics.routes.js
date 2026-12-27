import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { sendSuccess } from "../../shared/utils/api-response.js";
import { AnalyticsEvent } from "./AnalyticsEvent.model.js";
import { z } from "zod";

const eventSchema = z.object({
  type: z.enum(["page_view", "section_view", "click"]),
  path: z.string().trim().regex(/^\/(?!\/)[a-zA-Z0-9/_-]{0,190}$/),
  target: z.string().trim().regex(/^[a-zA-Z0-9/_-]{0,100}$/).optional()
}).strict();

export function createAnalyticsRouter() {
  const router = Router();
  router.post("/events", validate({ body: eventSchema }), ensureDatabaseConnection, async (req, res) => {
    await AnalyticsEvent.create(req.body);
    return sendSuccess(res, { statusCode: 202, message: "Event accepted" });
  });
  return router;
}
