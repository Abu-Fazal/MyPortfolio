import { AppError } from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/error-codes.js";

const DEFAULT_WINDOW_MS = 15 * 60 * 1000;
const MAX_TRACKED_KEYS = 5000;

/**
 * Bounded in-memory rate-limit store with optional external store injection for multi-instance deployments.
 */
export function createMemoryRateLimitStore() {
  const hits = new Map();

  function pruneExpired(now) {
    for (const [key, entry] of hits.entries()) {
      if (entry.resetAt <= now) {
        hits.delete(key);
      }
    }
  }

  return {
    increment(key, windowMs) {
      const now = Date.now();
      const existing = hits.get(key);

      if (!existing || existing.resetAt <= now) {
        if (hits.size >= MAX_TRACKED_KEYS) {
          pruneExpired(now);
        }
        if (hits.size >= MAX_TRACKED_KEYS) {
          const oldestKey = hits.keys().next().value;
          if (oldestKey !== undefined) {
            hits.delete(oldestKey);
          }
        }

        const created = { count: 1, resetAt: now + windowMs };
        hits.set(key, created);
        return created;
      }

      existing.count += 1;
      return existing;
    },
    reset() {
      hits.clear();
    }
  };
}

/**
 * Builds an Express rate-limiting middleware emitting standard RateLimit headers and 429 JSON responses.
 */
export function createRateLimiter({
  windowMs = DEFAULT_WINDOW_MS,
  limit = 300,
  prefix = "general",
  message = "Too many requests. Please try again later.",
  keyGenerator = (req) => req.ip || req.socket?.remoteAddress || "unknown",
  store = createMemoryRateLimitStore(),
  skip = () => false
} = {}) {
  return async (req, res, next) => {
    try {
      if (skip(req)) {
        return next();
      }

      const clientKey = `${prefix}:${keyGenerator(req)}`;
      const record = await store.increment(clientKey, windowMs);
      const remaining = Math.max(0, limit - record.count);
      const retryAfterSeconds = Math.max(1, Math.ceil((record.resetAt - Date.now()) / 1000));

      res.setHeader("RateLimit-Limit", String(limit));
      res.setHeader("RateLimit-Remaining", String(remaining));
      res.setHeader("RateLimit-Reset", String(retryAfterSeconds));

      if (record.count > limit) {
        res.setHeader("Retry-After", String(retryAfterSeconds));
        return next(new AppError(message, 429, ERROR_CODES.RATE_LIMIT_EXCEEDED));
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

// Pre-configured limiters matching TRD Section 8.11
export const generalApiLimiter = createRateLimiter({
  prefix: "api",
  limit: 300,
  windowMs: DEFAULT_WINDOW_MS
});

export const googleAuthLimiter = createRateLimiter({
  prefix: "google-auth",
  limit: 10,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many Google authentication attempts. Try again later."
});

export const adminLoginLimiter = createRateLimiter({
  prefix: "admin-login",
  limit: 5,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many login attempts. Try again later."
});

export const enquiryLimiter = createRateLimiter({
  prefix: "enquiry",
  limit: 5,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many enquiry submissions. Try again later."
});

export const commentLimiter = createRateLimiter({
  prefix: "comment",
  limit: 10,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many comment submissions. Try again later."
});

export const likeLimiter = createRateLimiter({
  prefix: "like",
  limit: 30,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many like actions. Try again later."
});

export const issueReportLimiter = createRateLimiter({
  prefix: "issue-report",
  limit: 5,
  windowMs: DEFAULT_WINDOW_MS,
  message: "Too many issue reports submitted. Try again later."
});
