import { config } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/error-codes.js";

export const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function extractTurnstileToken(req) {
  const headerToken = req.headers?.["x-turnstile-token"];
  if (typeof headerToken === "string" && headerToken.trim()) {
    return headerToken.trim();
  }

  if (req.body && typeof req.body === "object") {
    const bodyToken = req.body.turnstileToken || req.body["cf-turnstile-response"];
    if (typeof bodyToken === "string" && bodyToken.trim()) {
      return bodyToken.trim();
    }
  }

  return "";
}

/**
 * Factory creating Cloudflare Turnstile server-side verification middleware.
 */
export function createVerifyTurnstile({
  secretKey,
  fetchImpl = globalThis.fetch,
  timeoutMs = 5000,
  expectedAction,
  expectedHostname,
  verifyUrl = TURNSTILE_VERIFY_URL
} = {}) {
  return async (req, _res, next) => {
    try {
      const resolvedSecret = secretKey ?? config.auth.turnstileSecretKey;
      if (!resolvedSecret || !String(resolvedSecret).trim()) {
        throw new AppError(
          "Cloudflare Turnstile secret key is not configured.",
          500,
          ERROR_CODES.INTERNAL_ERROR
        );
      }

      const token = extractTurnstileToken(req);
      if (!token) {
        throw new AppError("Bot verification token is required.", 400, ERROR_CODES.BAD_REQUEST, [
          { field: "turnstileToken", message: "Turnstile verification token is required" }
        ]);
      }

      if (typeof fetchImpl !== "function") {
        throw new AppError(
          "HTTP client unavailable for Turnstile verification.",
          500,
          ERROR_CODES.INTERNAL_ERROR
        );
      }

      const formPayload = new URLSearchParams({
        secret: String(resolvedSecret).trim(),
        response: token
      });

      const remoteIp = req.ip || req.socket?.remoteAddress;
      if (remoteIp) {
        formPayload.set("remoteip", String(remoteIp));
      }

      const controller = new AbortController();
      const timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

      let response;
      try {
        response = await fetchImpl(verifyUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: formPayload.toString(),
          signal: controller.signal
        });
      } catch {
        throw new AppError(
          "Bot verification service is temporarily unavailable.",
          503,
          ERROR_CODES.SERVICE_UNAVAILABLE
        );
      } finally {
        clearTimeout(timeoutHandle);
      }

      if (!response?.ok) {
        throw new AppError(
          "Bot verification service returned an unexpected status.",
          503,
          ERROR_CODES.SERVICE_UNAVAILABLE
        );
      }

      let result;
      try {
        result = await response.json();
      } catch {
        throw new AppError(
          "Invalid response received from bot verification service.",
          503,
          ERROR_CODES.SERVICE_UNAVAILABLE
        );
      }

      if (!result || result.success !== true) {
        throw new AppError("Bot verification failed. Please try again.", 403, ERROR_CODES.FORBIDDEN, [
          { field: "turnstileToken", message: "Turnstile verification failed or expired" }
        ]);
      }

      if (expectedAction && result.action !== expectedAction) {
        throw new AppError(
          "Bot verification action mismatch.",
          403,
          ERROR_CODES.FORBIDDEN
        );
      }

      if (expectedHostname && result.hostname !== expectedHostname) {
        throw new AppError(
          "Bot verification hostname mismatch.",
          403,
          ERROR_CODES.FORBIDDEN
        );
      }

      req.turnstile = {
        verified: true,
        challengeTs: result.challenge_ts || null,
        hostname: result.hostname || null,
        action: result.action || null
      };

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export const verifyTurnstile = createVerifyTurnstile();
