import { OAuth2Client } from "google-auth-library";
import { config } from "../../../app/config/env.js";
import { AppError } from "../../../app/errors/AppError.js";
import { ERROR_CODES } from "../../../app/errors/error-codes.js";

const ALLOWED_GOOGLE_ISSUERS = new Set(["accounts.google.com", "https://accounts.google.com"]);

let cachedClient = null;
let cachedClientId = "";

function getDefaultOAuthClient(clientId) {
  if (!cachedClient || cachedClientId !== clientId) {
    cachedClient = new OAuth2Client(clientId);
    cachedClientId = clientId;
  }
  return cachedClient;
}

/**
 * Verifies a Google OAuth ID token against the configured Google Client ID
 * and enforces issuer, audience, and verified-email checks.
 */
export async function verifyGoogleIdToken(idToken, deps = {}) {
  const clientId = deps.clientId ?? config.auth.googleClientId;

  if (!clientId || !String(clientId).trim()) {
    throw new AppError(
      "Google OAuth client ID is not configured.",
      500,
      ERROR_CODES.INTERNAL_ERROR
    );
  }

  if (!idToken || typeof idToken !== "string" || !idToken.trim()) {
    throw new AppError("Google ID token is required.", 400, ERROR_CODES.BAD_REQUEST);
  }

  const oauthClient = deps.oauthClient || getDefaultOAuthClient(clientId);

  let ticket;
  try {
    ticket = await oauthClient.verifyIdToken({
      idToken: idToken.trim(),
      audience: clientId
    });
  } catch {
    throw new AppError(
      "Invalid or expired Google authentication credential.",
      401,
      ERROR_CODES.UNAUTHORIZED
    );
  }

  const payload = ticket?.getPayload?.();
  if (!payload || !payload.sub || !payload.email) {
    throw new AppError(
      "Google token payload is missing required identity fields.",
      401,
      ERROR_CODES.UNAUTHORIZED
    );
  }

  if (!ALLOWED_GOOGLE_ISSUERS.has(payload.iss)) {
    throw new AppError("Untrusted Google token issuer.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (payload.aud && payload.aud !== clientId) {
    throw new AppError("Google token audience mismatch.", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (payload.email_verified !== true) {
    throw new AppError(
      "Google account email address must be verified.",
      401,
      ERROR_CODES.UNAUTHORIZED
    );
  }

  const normalizedEmail = String(payload.email).toLowerCase().trim();
  const fallbackName = normalizedEmail.split("@")[0];

  return {
    googleId: String(payload.sub),
    email: normalizedEmail,
    name: String(payload.name || fallbackName).trim(),
    profileImage: payload.picture ? String(payload.picture) : null
  };
}
