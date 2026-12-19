import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";

function parseAllowedOrigins(rawOrigin) {
  if (!rawOrigin) {
    return ["http://localhost:5173"];
  }

  return rawOrigin
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

/**
 * Centralized backend environment configuration.
 * Secrets are loaded exclusively from process.env and never hardcoded.
 */
export const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv,
  isProduction: nodeEnv === "production",
  isDevelopment: nodeEnv === "development",
  isTest: nodeEnv === "test",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  allowedOrigins: parseAllowedOrigins(process.env.CLIENT_URL),
  mongodbUri: process.env.MONGODB_URI || "",
  db: {
    maxPoolSize: Number(process.env.MONGODB_MAX_POOL_SIZE) || 10,
    minPoolSize: Number(process.env.MONGODB_MIN_POOL_SIZE) || 1,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 10000
  }
};
