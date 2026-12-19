import mongoose from "mongoose";
import { config } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/error-codes.js";

const CACHE_KEY = "__myportfolioMongooseCache";

const READY_STATES = Object.freeze({
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting"
});

function getCache() {
  if (!globalThis[CACHE_KEY]) {
    globalThis[CACHE_KEY] = { conn: null, promise: null };
  }
  return globalThis[CACHE_KEY];
}

/**
 * Clears the global serverless Mongoose connection cache (primarily for testing).
 */
export function resetDatabaseCache() {
  const cache = getCache();
  cache.conn = null;
  cache.promise = null;
}

/**
 * Connects to MongoDB Atlas using Mongoose with global connection caching for Vercel serverless reuse.
 * Disables command buffering and configures bounded connection pooling.
 */
export async function connectDatabase(uri = config.mongodbUri, options = {}) {
  const { connector = mongoose, ...driverOptions } = options;
  const cache = getCache();
  const readyState = connector?.connection?.readyState;

  if (cache.conn && (readyState === undefined || readyState === 1)) {
    return cache.conn;
  }

  // Drop stale connection and promise references if underlying socket disconnected.
  if (cache.conn && readyState === 0) {
    cache.conn = null;
    cache.promise = null;
  }

  if (!uri || typeof uri !== "string" || !uri.trim()) {
    throw new AppError("MongoDB connection URI is not configured.", 500, ERROR_CODES.DATABASE_ERROR);
  }

  if (typeof connector.set === "function") {
    connector.set("bufferCommands", false);
  }

  const mongooseOptions = {
    bufferCommands: false,
    maxPoolSize: config.db.maxPoolSize,
    minPoolSize: config.db.minPoolSize,
    serverSelectionTimeoutMS: config.db.serverSelectionTimeoutMS,
    socketTimeoutMS: config.db.socketTimeoutMS,
    connectTimeoutMS: config.db.connectTimeoutMS,
    ...driverOptions
  };

  if (!cache.promise) {
    cache.promise = connector.connect(uri, mongooseOptions);
  }

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (error) {
    // Reset failed promise so subsequent invocations can attempt reconnection.
    cache.promise = null;
    cache.conn = null;
    throw error;
  }
}

/**
 * Returns a non-sensitive readiness summary of the current Mongoose connection.
 */
export function getDatabaseStatus(connector = mongoose) {
  const stateCode = connector?.connection?.readyState ?? 0;
  return {
    connected: stateCode === 1,
    state: READY_STATES[stateCode] || "unknown"
  };
}

/**
 * Disconnects Mongoose and resets the cached connection state.
 */
export async function disconnectDatabase(connector = mongoose) {
  resetDatabaseCache();
  if (connector?.connection?.readyState && connector.connection.readyState !== 0) {
    await connector.disconnect();
  }
}

/**
 * Express middleware ensuring an active database connection before executing DB-backed routes.
 */
export async function ensureDatabaseConnection(_req, _res, next) {
  await connectDatabase();
  next();
}
