import { config } from "../../../app/config/env.js";

/**
 * Isolated cookie namespaces preventing collision between regular users and Admin (ADR-003).
 */
export const AUTH_COOKIE_NAMES = Object.freeze({
  USER_ACCESS: "mp_user_access",
  USER_REFRESH: "mp_user_refresh",
  ADMIN_ACCESS: "mp_admin_access",
  ADMIN_REFRESH: "mp_admin_refresh"
});

const DURATION_MULTIPLIERS = Object.freeze({
  ms: 1,
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000
});

/**
 * Converts JWT duration expressions (e.g., "30m", "7d", "30d") or seconds to milliseconds.
 */
export function parseDurationToMs(duration, fallbackMs = 30 * 60 * 1000) {
  if (typeof duration === "number" && Number.isFinite(duration) && duration > 0) {
    return duration * 1000;
  }

  if (typeof duration !== "string") {
    return fallbackMs;
  }

  const trimmed = duration.trim();
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed) * 1000;
  }

  const match = /^(\d+)\s*(ms|s|m|h|d)$/i.exec(trimmed);
  if (!match) {
    return fallbackMs;
  }

  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  return amount * (DURATION_MULTIPLIERS[unit] || 1000);
}

/**
 * Parses an HTTP Cookie header into a key-value dictionary without third-party middleware overhead.
 */
export function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader || typeof cookieHeader !== "string") {
    return result;
  }

  for (const part of cookieHeader.split(";")) {
    const eqIndex = part.indexOf("=");
    if (eqIndex <= 0) {
      continue;
    }

    const key = part.slice(0, eqIndex).trim();
    const rawValue = part.slice(eqIndex + 1).trim();
    if (!key) {
      continue;
    }

    try {
      result[key] = decodeURIComponent(rawValue);
    } catch {
      result[key] = rawValue;
    }
  }

  return result;
}

export function buildAuthCookieOptions({ isProduction = config.isProduction, maxAge } = {}) {
  const options = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/"
  };

  if (typeof maxAge === "number") {
    options.maxAge = maxAge;
  }

  return options;
}

function setIsolatedCookies(
  res,
  { accessCookieName, refreshCookieName, accessToken, refreshToken, accessMs, refreshMs, isProduction }
) {
  res.cookie(
    accessCookieName,
    accessToken,
    buildAuthCookieOptions({ isProduction, maxAge: accessMs })
  );
  res.cookie(
    refreshCookieName,
    refreshToken,
    buildAuthCookieOptions({ isProduction, maxAge: refreshMs })
  );
}

function clearIsolatedCookies(res, { accessCookieName, refreshCookieName, isProduction }) {
  const clearOptions = buildAuthCookieOptions({ isProduction });
  res.clearCookie(accessCookieName, clearOptions);
  res.clearCookie(refreshCookieName, clearOptions);
}

export function setUserAuthCookies(res, { accessToken, refreshToken }, options = {}) {
  const authCfg = options.authConfig ? { ...config.auth, ...options.authConfig } : config.auth;
  setIsolatedCookies(res, {
    accessCookieName: AUTH_COOKIE_NAMES.USER_ACCESS,
    refreshCookieName: AUTH_COOKIE_NAMES.USER_REFRESH,
    accessToken,
    refreshToken,
    accessMs: parseDurationToMs(authCfg.userAccessExpiresIn, 30 * 60 * 1000),
    refreshMs: parseDurationToMs(authCfg.userRefreshExpiresIn, 30 * 24 * 60 * 60 * 1000),
    isProduction: options.isProduction ?? config.isProduction
  });
}

export function clearUserAuthCookies(res, options = {}) {
  clearIsolatedCookies(res, {
    accessCookieName: AUTH_COOKIE_NAMES.USER_ACCESS,
    refreshCookieName: AUTH_COOKIE_NAMES.USER_REFRESH,
    isProduction: options.isProduction ?? config.isProduction
  });
}

export function setAdminAuthCookies(res, { accessToken, refreshToken }, options = {}) {
  const authCfg = options.authConfig ? { ...config.auth, ...options.authConfig } : config.auth;
  setIsolatedCookies(res, {
    accessCookieName: AUTH_COOKIE_NAMES.ADMIN_ACCESS,
    refreshCookieName: AUTH_COOKIE_NAMES.ADMIN_REFRESH,
    accessToken,
    refreshToken,
    accessMs: parseDurationToMs(authCfg.adminAccessExpiresIn, 30 * 60 * 1000),
    refreshMs: parseDurationToMs(authCfg.adminRefreshExpiresIn, 24 * 60 * 60 * 1000),
    isProduction: options.isProduction ?? config.isProduction
  });
}

export function clearAdminAuthCookies(res, options = {}) {
  clearIsolatedCookies(res, {
    accessCookieName: AUTH_COOKIE_NAMES.ADMIN_ACCESS,
    refreshCookieName: AUTH_COOKIE_NAMES.ADMIN_REFRESH,
    isProduction: options.isProduction ?? config.isProduction
  });
}
