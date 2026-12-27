import express from "express";
import cors from "cors";
import { config } from "./config/env.js";
import { getDatabaseStatus } from "./database/connection.js";
import { AppError } from "./errors/AppError.js";
import { ERROR_CODES } from "./errors/error-codes.js";
import { errorHandler, notFoundHandler } from "./errors/error-handler.js";
import { createRateLimiter } from "./middleware/rate-limit.middleware.js";
import { requestIdMiddleware } from "./middleware/request-id.middleware.js";
import { securityHeadersMiddleware } from "./middleware/security-headers.middleware.js";
import { createAdminAuthRouter, createAuthRouter } from "../features/auth/index.js";
import { createAdminRouter } from "../features/admin/admin.routes.js";
import { createPublicProjectRouter } from "../features/projects/project-public.routes.js";
import {
  createPublicCategoryRouter,
  createPublicJournalRouter
} from "../features/journal/journal-public.routes.js";
import { createEnquiryRouter } from "../features/enquiries/enquiries.routes.js";
import { createJournalInteractionsRouter } from "../features/journal/journal-interactions.routes.js";
import { createIssueReportRouter } from "../features/issue-reports/issue-reports.routes.js";
import { createBooksPublicRouter } from "../features/books/books-public.routes.js";
import { createNotesPublicRouter } from "../features/notes/notes-public.routes.js";
import { createAnalyticsRouter } from "../features/analytics/analytics.routes.js";
import { JournalPost } from "../features/journal/models/JournalPost.model.js";
import { timingSafeEqual } from "node:crypto";
import { ensureDatabaseConnection } from "./database/connection.js";

/**
 * Creates and configures the Express 5 application instance.
 */
export function createApp(options = {}) {
  const { authDeps = {} } = options;
  const app = express();

  app.disable("x-powered-by");

  // Trust Vercel / reverse-proxy headers for accurate IP and protocol handling.
  app.set("trust proxy", 1);

  app.use(requestIdMiddleware);
  app.use(securityHeadersMiddleware);
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new AppError("Origin not allowed by CORS", 403, ERROR_CODES.FORBIDDEN));
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id", "X-Turnstile-Token"]
    })
  );

  app.use(
    "/api",
    options.generalRateLimiter ||
      createRateLimiter({
        prefix: "api",
        limit: 300,
        windowMs: 15 * 60 * 1000
      })
  );

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: "MyPortfolio Backend API",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: getDatabaseStatus()
    });
  });

  app.get("/api", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Abu Fazal Portfolio API is operational.",
      version: "1.0.0"
    });
  });

  app.get("/", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to Abu Fazal Portfolio API",
      version: "1.0.0",
      docs: "/api - API root endpoint",
      health: "/api/health - Health check endpoint"
    });
  });

  // Phase 2 Isolated Authentication Routers
  app.use("/api/auth", createAuthRouter(authDeps));
  app.use("/api/admin/auth", createAdminAuthRouter(authDeps));
  app.use("/api/admin", createAdminRouter(authDeps));

  // Public content and enquiry endpoints
  app.use("/api/projects", createPublicProjectRouter());
  app.use("/api/journal", createPublicJournalRouter());
  app.use("/api/journal", createJournalInteractionsRouter());
  app.use("/api/categories", createPublicCategoryRouter());
  app.use("/api/enquiries", createEnquiryRouter());
  app.use("/api/issue-reports", createIssueReportRouter());
  app.use("/api/books", createBooksPublicRouter());
  app.use("/api/notes", createNotesPublicRouter());
  app.use("/api/analytics", createAnalyticsRouter());
  app.get("/api/cron/publish", ensureDatabaseConnection, async (req, res, next) => {
    try {
      const expected = config.cronSecret;
      const supplied = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
      if (!expected || supplied.length !== expected.length || !timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }
      const now = new Date();
      const result = await JournalPost.updateMany({ status: "scheduled", scheduledFor: { $lte: now }, isDeleted: false }, { $set: { status: "published", publishedAt: now, scheduledFor: null } });
      return res.json({ success: true, published: result.modifiedCount });
    } catch (error) { return next(error); }
  });

  // Fallback 404 handler for unknown API routes (Express 5 compatible)
  app.use("/api", notFoundHandler);

  // Centralized error middleware must be registered last
  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
