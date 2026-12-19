import express from "express";
import cors from "cors";
import { config } from "./config/env.js";
import { getDatabaseStatus } from "./database/connection.js";
import { AppError } from "./errors/AppError.js";
import { ERROR_CODES } from "./errors/error-codes.js";
import { errorHandler, notFoundHandler } from "./errors/error-handler.js";
import { requestIdMiddleware } from "./middleware/request-id.middleware.js";

/**
 * Creates and configures the Express 5 application instance.
 */
export function createApp() {
  const app = express();

  // Trust Vercel / reverse-proxy headers for accurate IP and protocol handling.
  app.set("trust proxy", 1);

  app.use(requestIdMiddleware);
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new AppError("Origin not allowed by CORS", 403, ERROR_CODES.FORBIDDEN));
      },
      credentials: true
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

  // Fallback 404 handler for unknown API routes (Express 5 compatible)
  app.use("/api", notFoundHandler);

  // Centralized error middleware must be registered last
  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
