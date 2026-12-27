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
import { z } from "zod";
import { createHash, randomBytes } from "node:crypto";
import { Resend } from "resend";
import { config } from "../../app/config/env.js";
import { NewsletterSubscription } from "./models/NewsletterSubscription.model.js";

export function createPublicJournalRouter() {
  const router = Router();
  const controller = createPublicJournalController();

  router.use(noStoreCacheMiddleware);

  router.post("/newsletter/subscribe", validate({ body: z.object({ email: z.string().trim().email().max(254) }).strict() }), ensureDatabaseConnection, async (req, res, next) => {
    try {
      const email = req.body.email.toLowerCase();
      const existing = await NewsletterSubscription.findOne({ email });
      if (existing?.confirmedAt) return sendSuccess(res, { message: "If confirmation is needed, an email has been sent." });
      if (!config.email.resendApiKey || !config.email.from) return res.status(503).json({ success: false, message: "Newsletter email is not configured." });
      const token = randomBytes(32).toString("hex");
      await NewsletterSubscription.findOneAndUpdate({ email }, { email, tokenHash: createHash("sha256").update(token).digest("hex"), tokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }, { upsert: true, new: true, runValidators: true });
      const confirmUrl = `${config.clientUrl.replace(/\/$/, "")}/api/journal/newsletter/confirm?token=${token}`;
      await new Resend(config.email.resendApiKey).emails.send({ from: config.email.from, to: email, subject: "Confirm your journal updates", text: `Confirm your subscription within 24 hours: ${confirmUrl}` });
      return sendSuccess(res, { message: "If confirmation is needed, an email has been sent." });
    } catch (error) { return next(error); }
  });

  router.get("/newsletter/confirm", ensureDatabaseConnection, async (req, res, next) => {
    try {
      const token = typeof req.query.token === "string" ? req.query.token : "";
      if (!/^[a-f0-9]{64}$/.test(token)) return res.redirect(`${config.clientUrl}/journal?newsletter=invalid`);
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const subscription = await NewsletterSubscription.findOne({ tokenHash, tokenExpiresAt: { $gt: new Date() } }).select("+tokenHash");
      if (!subscription) return res.redirect(`${config.clientUrl}/journal?newsletter=invalid`);
      subscription.confirmedAt = new Date();
      subscription.tokenHash = "";
      subscription.tokenExpiresAt = null;
      await subscription.save();
      return res.redirect(`${config.clientUrl}/journal?newsletter=confirmed`);
    } catch (error) { return next(error); }
  });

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
