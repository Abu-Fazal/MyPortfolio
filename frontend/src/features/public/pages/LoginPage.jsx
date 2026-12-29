import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const buttonRef = useRef(null);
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

  const handleCredentialRef = useRef(handleCredential);
  useEffect(() => {
    handleCredentialRef.current = handleCredential;
  });

  useEffect(() => {
    if (!clientId || clientId === "your_google_client_id.apps.googleusercontent.com") return undefined;

    let cancelled = false;
    const renderButton = () => {
      if (cancelled || !window.google?.accounts?.id || !buttonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => handleCredentialRef.current(response)
      });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        width: Math.min(400, buttonRef.current.clientWidth || 400),
        locale: "en-US"
      });
    };

    const existingScript = document.querySelector(`script[src="${GOOGLE_SCRIPT_URL}"]`);
    if (window.google?.accounts?.id) {
      renderButton();
    } else if (existingScript) {
      existingScript.addEventListener("load", renderButton, { once: true });
    } else {
      const script = document.createElement("script");
      script.src = GOOGLE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = renderButton;
      script.onerror = () => !cancelled && setError("Google sign-in could not load. Check your connection and try again.");
      document.body.appendChild(script);
    }

    return () => { cancelled = true; };
  }, [clientId]);

  return (
    <main className="about-page-bg login-screen min-h-screen px-4 text-text sm:px-6">
      <div className="login-frame mx-auto flex min-h-screen w-full max-w-[520px] flex-col justify-center sm:translate-y-4">
        <Link to="/" className="login-return mb-6 inline-flex items-center gap-1.5 self-start font-code-sm text-code-sm uppercase tracking-wide text-text-secondary transition-colors hover:text-accent">
          <Icon name="arrow_back" size={14} />
          <span>Return to Portfolio</span>
        </Link>

        <header className="login-heading mb-6 sm:hidden">
          <h1 className="theme-gradient-text font-headline-lg text-headline-lg font-semibold tracking-tight">Welcome Back</h1>
          <p className="mt-1 font-body-md text-body-md text-text-secondary">Choose how you want to sign in.</p>
        </header>

        <nav aria-label="Choose login type" className="login-tabs mb-6 grid grid-cols-2 gap-1 rounded-[12px] border border-border-subtle bg-surface-raised p-1 sm:hidden">
          <span aria-current="page" className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-cta-bg px-3 text-cta-text shadow-sm">
            <Icon name="person" size={16} />
            <span className="font-headline-sm text-[13px]">User Login</span>
          </span>
          <Link to="/admin/login" className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-3 text-text-secondary transition-colors hover:text-text">
            <Icon name="lock" size={16} />
            <span className="font-headline-sm text-[13px]">Admin Login</span>
          </Link>
        </nav>

        <section className="theme-card theme-card--feature login-card min-h-[535px] px-6 py-10 sm:px-12 sm:pb-12 sm:pt-[52px]">
          <div className="login-desktop-heading relative z-[2] hidden sm:block">
            <h1 className="theme-gradient-text font-headline-lg text-headline-lg font-semibold tracking-tight">Welcome Back</h1>
            <p className="mt-1 font-body-md text-body-md text-text-secondary">Choose how you want to sign in.</p>
            <nav aria-label="Choose login type" className="mt-6 grid grid-cols-2 gap-1 rounded-[12px] border border-border-subtle bg-surface-raised p-1">
              <span aria-current="page" className="flex min-h-9 items-center justify-center gap-2 rounded-[10px] bg-cta-bg px-3 text-cta-text shadow-sm">
                <Icon name="person" size={15} /><span className="font-headline-sm text-[13px]">User Login</span>
              </span>
              <Link to="/admin/login" className="flex min-h-9 items-center justify-center gap-2 rounded-[10px] px-3 text-text-secondary transition-colors hover:text-text">
                <Icon name="lock" size={15} /><span className="font-headline-sm text-[13px]">Admin Login</span>
              </Link>
            </nav>
          </div>
          <div className="login-card-copy relative z-[2]">
            <h2 className="hidden font-headline-sm text-headline-sm font-medium text-text sm:hidden">Client &amp; Reviewer Portal</h2>
            <p className="mt-1 font-body-md text-body-md leading-relaxed text-text-secondary sm:hidden">
              Sign in securely using your Google account to access private case studies, design drafts, and project deliverables.
            </p>
            <p className="mt-1 hidden font-body-md text-body-md leading-relaxed text-text-secondary sm:block">
              Sign in securely using your Google account to access private project previews, collaborate on client scopes, or bookmark articles.
            </p>
          </div>

          <div className="login-google relative z-[2] mt-6">
            {error ? <p role="alert" className="mb-3 rounded-[10px] border border-error/40 bg-error/10 px-3 py-2 font-body-sm text-body-sm text-error">{error}</p> : null}
            <div className="google-button-shell relative flex min-h-12 items-center justify-center rounded-[10px] border border-border-strong bg-white px-4">
              {clientId && clientId !== "your_google_client_id.apps.googleusercontent.com" ? (
                <div ref={buttonRef} aria-label="Continue with Google" className="google-provider-button flex w-full items-center justify-center" />
              ) : (
                <button type="button" className="flex min-h-12 w-full items-center justify-center font-headline-sm text-[14px] font-medium text-black" onClick={() => setError("Google sign-in is not configured yet. Please try again later.")} aria-label="Continue with Google">
                  {status === "loading" ? "Signing in…" : "Continue with Google"}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
      <style>{`
        .login-card-copy { margin-top: 56px; }
        @media (min-width: 640px) {
          .login-card-copy h2 { display: none; }
          .login-card-copy { margin-top: 56px; }
        }
        @media (max-width: 639px) {
          .login-frame { justify-content: flex-start; padding-top: 100px; padding-bottom: 32px; }
          .login-return { display: none; }
          .login-heading { margin-bottom: 24px; }
          .login-heading h1 { font-size: 32px; line-height: 1.2; }
          .login-tabs { margin-bottom: 22px; }
          .login-card { min-height: 306px; padding: 64px 24px 48px; }
          .login-card-copy { margin-top: 0; }
          .login-card-copy h2 { display: block; }
          .login-card-copy h2 { font-size: 18px; line-height: 1.4; }
          .login-google { margin-top: 22px; }
        }
      `}</style>
    </main>
  );
}
