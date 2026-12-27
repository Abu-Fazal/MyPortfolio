import crypto from "node:crypto";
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

function deriveSubSecret(baseSecret, domain) {
  if (!baseSecret) {
    return "";
  }
  return crypto.createHmac("sha256", baseSecret).update(domain).digest("hex");
}

const rawUserJwtSecret = process.env.JWT_SECRET || "";
const rawAdminJwtSecret = process.env.ADMIN_JWT_SECRET || "";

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
  cronSecret: process.env.CRON_SECRET || "",
  email: {
    resendApiKey: process.env.RESEND_API_KEY || "",
    from: process.env.RESEND_FROM_EMAIL || process.env.SENDER_EMAIL || "",
    adminNotification: process.env.ADMIN_NOTIFICATION_EMAIL || ""
  },
  allowedOrigins: parseAllowedOrigins(process.env.CLIENT_URL),
  mongodbUri: process.env.MONGODB_URI || "",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || ""
  },
  db: {
    maxPoolSize: Number(process.env.MONGODB_MAX_POOL_SIZE) || 10,
    minPoolSize: Number(process.env.MONGODB_MIN_POOL_SIZE) || 1,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 10000
  },
  auth: {
    issuer: "myportfolio-api",
    userAudience: "myportfolio:user",
    adminAudience: "myportfolio:admin",
    userAccessSecret: rawUserJwtSecret,
    userRefreshSecret:
      process.env.JWT_REFRESH_SECRET ||
      deriveSubSecret(rawUserJwtSecret, "myportfolio:user:refresh"),
    userAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "30m",
    userRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || process.env.JWT_EXPIRES_IN || "30d",
    adminAccessSecret: rawAdminJwtSecret,
    adminRefreshSecret:
      process.env.ADMIN_JWT_REFRESH_SECRET ||
      deriveSubSecret(rawAdminJwtSecret, "myportfolio:admin:refresh"),
    adminAccessExpiresIn: process.env.ADMIN_JWT_ACCESS_EXPIRES_IN || "30m",
    adminRefreshExpiresIn:
      process.env.ADMIN_JWT_REFRESH_EXPIRES_IN || process.env.ADMIN_JWT_EXPIRES_IN || "1d",
    bcryptSaltRounds: 12,
    googleClientId: process.env.GOOGLE_CLIENT_ID || "",
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || "",
    adminBootstrapUsername: process.env.ADMIN_USERNAME || "",
    adminBootstrapPassword: process.env.ADMIN_PASSWORD || "",
    adminNotificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL || ""
  }
};
