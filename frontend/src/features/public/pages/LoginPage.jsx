import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ThemeToggle } from "../../../design-system/molecules/ThemeToggle.jsx";
import AdminLoginPage from "../../admin/pages/AdminLoginPage.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";
import { useThemeStore } from "../../../shared/store/index.js";

const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

const LOGIN_TABS = [
  { key: "user", label: "User Login", icon: "user", path: "/login" },
  { key: "admin", label: "Admin Login", icon: "lock", path: "/admin/login" }
];

function GoogleSignInButton({ clientId, theme, status, onCredential, onError }) {
  const buttonRef = useRef(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onCredentialRef.current = onCredential;
    onErrorRef.current = onError;
  });

  useEffect(() => {
    if (!clientId || clientId === "your_google_client_id.apps.googleusercontent.com") {
      return undefined;
    }

    let cancelled = false;
    let lastWidth = 0;

    const renderButton = (force = false) => {
      const container = buttonRef.current;
      if (cancelled || !window.google?.accounts?.id || !container) return;
      const measured = Math.floor(container.getBoundingClientRect().width || container.clientWidth || 320);
      const nextWidth = Math.max(200, Math.min(400, measured));
      if (!force && lastWidth === nextWidth && container.childElementCount > 0) return;
      lastWidth = nextWidth;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => onCredentialRef.current?.(response)
      });
      container.innerHTML = "";
      window.google.accounts.id.renderButton(container, {
        theme: theme === "dark" ? "filled_black" : "outline",
        size: "large",
        text: "continue_with",
        shape: "pill",
        width: nextWidth,
        locale: "en-US"
      });
    };

    const existingScript = document.querySelector(`script[src="${GOOGLE_SCRIPT_URL}"]`);
    const onScriptReady = () => renderButton(true);
    if (window.google?.accounts?.id) {
      renderButton(true);
    } else if (existingScript) {
      existingScript.addEventListener("load", onScriptReady, { once: true });
    } else {
      const script = document.createElement("script");
      script.src = GOOGLE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = onScriptReady;
      script.onerror = () => {
        if (!cancelled) {
          onErrorRef.current?.("Google sign-in could not load. Check your connection and try again.");
        }
      };
      document.body.appendChild(script);
    }

    const observer =
      typeof ResizeObserver === "undefined" || !buttonRef.current
        ? null
        : new ResizeObserver(() => renderButton(false));
    if (buttonRef.current) observer?.observe(buttonRef.current);

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [clientId, theme]);

  if (!clientId || clientId === "your_google_client_id.apps.googleusercontent.com") {
    return (
      <button
        type="button"
        data-no-cursor-ring=""
        className="flex min-h-[44px] w-full max-w-[400px] items-center justify-center rounded-full border-0 bg-white px-5 font-headline-sm text-[14px] font-medium text-black transition-opacity hover:opacity-90"
        onClick={() => onErrorRef.current?.("Google sign-in is not configured yet. Please try again later.")}
        aria-label="Continue with Google"
      >
        {status === "loading" ? "Signing in…" : "Continue with Google"}
      </button>
    );
  }

  return (
    <div
      ref={buttonRef}
      aria-label="Continue with Google"
      className="google-provider-button flex min-h-[44px] w-full max-w-[400px] items-center justify-center"
    />
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState(() =>
    location.pathname.startsWith("/admin/login") ? "admin" : "user"
  );
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const clientId = import.meta.env?.VITE_GOOGLE_CLIENT_ID;
  const requestedPath = location.state?.from;
  const redirectTarget =
    typeof requestedPath === "string" &&
    requestedPath.startsWith("/") &&
    !requestedPath.startsWith("//")
      ? requestedPath
      : "/account";

  useEffect(() => {
    setMode(location.pathname.startsWith("/admin/login") ? "admin" : "user");
  }, [location.pathname]);

  function switchMode(nextMode) {
    if (nextMode === mode) return;
    setError("");
    setMode(nextMode);
    const targetPath = nextMode === "admin" ? "/admin/login" : "/login";
    if (location.pathname !== targetPath) {
      navigate(targetPath, { replace: true, state: location.state });
    }
  }

  const handleCredential = async (response) => {
    setStatus("loading");
    setError("");
    try {
      const result = await authApi.loginWithGoogle(response.credential);
      const data = result.data;
      useAuthStore.getState().setSession({
        user: data.user,
        role: data.user.role || "user",
        accessToken: data.accessToken
      });
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setStatus("idle");
      setError(err?.message || "Google sign-in failed. Please try again.");
    }
  };

  const isAdmin = mode === "admin";

  return (
    <main className="about-page-bg login-screen flex min-h-screen flex-col text-text">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <ThemeCtaButton
          as={Link}
          to="/"
          variant="transparent"
          size="sm"
          pulse={false}
          label="Back to Home"
          data-no-reveal
        />
        <ThemeToggle theme={theme} onToggle={toggleTheme} showLabel />
      </header>

      <div className="login-frame mx-auto flex w-full max-w-[520px] flex-1 flex-col justify-center px-4 pb-10 sm:px-6">
        <section className="theme-card theme-card--feature login-card w-full p-6 sm:p-10">
          <div className="relative z-[2]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`heading-${mode}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="theme-gradient-text font-headline-lg text-headline-lg font-semibold tracking-tight">
                  {isAdmin ? "Administrator Sign In" : "Welcome Back"}
                </h1>
                <p className="mt-1 font-body-md text-body-md text-text-secondary">
                  {isAdmin
                    ? "Restricted access using your Admin ID and password."
                    : "Choose how you want to sign in."}
                </p>
              </motion.div>
            </AnimatePresence>

            <div
              role="tablist"
              aria-label="Choose login type"
              className="mt-6 grid grid-cols-2 gap-1 rounded-[12px] border border-border-subtle bg-surface-raised p-1"
            >
              {LOGIN_TABS.map((tab) => {
                const active = mode === tab.key;
                return (
                  <button
                    key={tab.key}
                    id={`auth-tab-${tab.key}`}
                    type="button"
                    role="tab"
                    data-no-cursor-ring=""
                    aria-selected={active}
                    aria-controls={`auth-panel-${tab.key}`}
                    onClick={() => switchMode(tab.key)}
                    className={`relative flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-3 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active ? "text-on-accent" : "text-text-secondary hover:text-text"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="auth-mode-pill"
                        aria-hidden="true"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-[10px] border border-accent bg-accent shadow-md ring-2 ring-accent/30"
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Icon name={tab.icon} size={15} />
                      <span className="font-headline-sm text-[13px] font-semibold">{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex min-h-[244px] flex-col justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {mode === "user" ? (
                  <motion.div
                    key="user-panel"
                    id="auth-panel-user"
                    role="tabpanel"
                    aria-labelledby="auth-tab-user"
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[244px] flex-col justify-center gap-6"
                  >
                    <p className="font-body-md leading-relaxed text-text-secondary">
                      Sign in with Google to like articles, join discussions, and view your saved activity.
                    </p>
                    <div>
                      {error ? (
                        <p role="alert" className="mb-3 rounded-[10px] border border-error/40 bg-error/10 px-3 py-2 font-body-sm text-body-sm text-error">
                          {error}
                        </p>
                      ) : null}
                      <div className="google-button-shell relative flex min-h-14 w-full items-center justify-center py-1">
                        <div className="google-cta-frame">
                          <div className="google-cta-frame__inner">
                            <GoogleSignInButton
                              clientId={clientId}
                              theme={theme}
                              status={status}
                              onCredential={handleCredential}
                              onError={setError}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="admin-panel"
                    id="auth-panel-admin"
                    role="tabpanel"
                    aria-labelledby="auth-tab-admin"
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[244px] flex-col justify-center"
                  >
                    <AdminLoginPage embedded />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
      <style>{`
        .google-provider-button,
        .google-provider-button > div,
        .google-provider-button iframe { max-width: 100% !important; margin-inline: auto !important; }
        @media (max-width: 639px) {
          .login-frame { justify-content: flex-start; padding-top: 20px; padding-bottom: 32px; }
        }
      `}</style>
    </main>
  );
}
