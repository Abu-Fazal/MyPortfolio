import axios from "axios";
import { useAuthStore } from "../../shared/store/auth.store.js";

const AUTH_BYPASS_PATHS = [
  "/auth/google",
  "/auth/refresh",
  "/auth/logout",
  "/admin/auth/login",
  "/admin/auth/refresh",
  "/admin/auth/logout"
];

/**
 * Normalized frontend API error carrying backend error contract metadata.
 */
export class ApiClientError extends Error {
  constructor({
    message = "An unexpected request error occurred.",
    statusCode = 500,
    code = "INTERNAL_ERROR",
    errors = [],
    isNetworkError = false,
    originalError = null
  } = {}) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
    this.code = code;
    this.errors = Array.isArray(errors) ? errors : [];
    this.isNetworkError = Boolean(isNetworkError);
    this.originalError = originalError;
  }
}

export function normalizeApiError(error) {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (!error?.response) {
    return new ApiClientError({
      message: "Network error. Please check your connection and try again.",
      statusCode: 0,
      code: "NETWORK_ERROR",
      isNetworkError: true,
      originalError: error
    });
  }

  const { status, data } = error.response;
  return new ApiClientError({
    message: data?.message || error.message || "Request failed.",
    statusCode: status,
    code: data?.code || "API_ERROR",
    errors: Array.isArray(data?.errors) ? data.errors : [],
    isNetworkError: false,
    originalError: error
  });
}

function shouldSkipRefresh(url = "") {
  return AUTH_BYPASS_PATHS.some((path) => url.includes(path));
}

function resolveDefaultBaseUrl() {
  return import.meta?.env?.VITE_API_URL || "/api";
}

/**
 * Creates a configured Axios API client with auth header injection,
 * normalized error mapping, and single-flight 401 session refresh.
 */
export function createApiClient({
  baseURL = resolveDefaultBaseUrl(),
  authStore = useAuthStore,
  timeout = 15000,
  adapter
} = {}) {
  const client = axios.create({
    baseURL,
    timeout,
    headers: {
      "Content-Type": "application/json"
    },
    withCredentials: true,
    ...(adapter ? { adapter } : {})
  });

  let refreshPromise = null;

  client.interceptors.request.use(
    (requestConfig) => {
      const accessToken = authStore.getState()?.accessToken;
      if (accessToken && !requestConfig.headers?.Authorization) {
        requestConfig.headers = requestConfig.headers || {};
        requestConfig.headers.Authorization = `Bearer ${accessToken}`;
      }
      return requestConfig;
    },
    (error) => Promise.reject(normalizeApiError(error))
  );

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error?.config;
      const status = error?.response?.status;
      const currentState = authStore.getState();

      const canAttemptRefresh =
        status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !shouldSkipRefresh(originalRequest.url || "") &&
        Boolean(currentState?.isAuthenticated && currentState?.role);

      if (!canAttemptRefresh) {
        return Promise.reject(normalizeApiError(error));
      }

      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          const refreshUrl =
            currentState.role === "admin" ? "/admin/auth/refresh" : "/auth/refresh";

          refreshPromise = client
            .post(refreshUrl, null, { _retry: true })
            .then((refreshResponse) => {
              const payload = refreshResponse?.data?.data || {};
              const nextAccessToken = payload.accessToken || null;
              const nextAccount = payload.admin || payload.user || currentState.user;

              authStore.getState().setSession({
                user: nextAccount,
                role: currentState.role,
                accessToken: nextAccessToken
              });

              return nextAccessToken;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const refreshedToken = await refreshPromise;
        if (refreshedToken) {
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${refreshedToken}`;
        }

        return client(originalRequest);
      } catch (refreshError) {
        authStore.getState().logout();
        return Promise.reject(normalizeApiError(refreshError));
      }
    }
  );

  return client;
}

const apiClient = createApiClient();
export default apiClient;
