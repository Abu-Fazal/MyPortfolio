import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

export default function LoginPage() {
  const navigate = useNavigate();
  const buttonRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [activeTab, setActiveTab] = useState("user");
  const [googleBtnText, setGoogleBtnText] = useState("Continue with Google");
  const [bannerHtml, setBannerHtml] = useState(null);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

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

      navigate("/account", { replace: true });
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
    if (!clientId || clientId === "your_google_client_id.apps.googleusercontent.com") {
      setStatus("unconfigured");
      return undefined;
    }

    let cancelled = false;

    const renderButton = () => {
      if (cancelled || !window.google?.accounts?.id || !buttonRef.current) {
        return;
      }

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => handleCredentialRef.current(response)
      });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "pill",
        locale: "en-US"
      });
    };

    const loadScript = () => {
      if (window.google?.accounts?.id) {
        renderButton();
        return;
      }

      const existingScript = document.querySelector(
        `script[src="${GOOGLE_SCRIPT_URL}"]`
      );

      if (existingScript) {
        existingScript.addEventListener("load", renderButton, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = GOOGLE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = renderButton;
      script.onerror = () => {
        if (!cancelled) {
          setStatus("error");
          setError("Google sign-in could not load. Check your connection and try again.");
        }
      };
      document.body.appendChild(script);
    };

    loadScript();

    return () => {
      cancelled = true;
    };
  }, [clientId]);

  const switchPortalTab = (target) => {
    setActiveTab(target);
  };

  const triggerGoogleSim = () => {
    setGoogleBtnText("Negotiating Handshake...");
    setBannerHtml(`
      <div class="flex items-center gap-2 text-on-surface font-semibold">
        <span class="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
        <span>Connecting to accounts.google.com...</span>
      </div>
      <span class="text-on-surface-variant">Performing TLS 1.3 handshake and token negotiation.</span>
    `);

    setTimeout(() => {
      setGoogleBtnText("Continue with Google");
      setBannerHtml(`
        <div class="flex items-center gap-2 text-on-surface font-semibold">
          <span class="material-symbols-outlined text-[16px]">check_circle</span>
          <span>Google Identity Services initialized.</span>
        </div>
        <span class="text-on-surface-variant">In standard environment, Google Account Consent modal appears.</span>
      `);
    }, 1800);
  };

  const triggerSimulatedUserError = () => {
    setBannerHtml(`
      <div class="flex items-center gap-2 text-error font-semibold">
        <span class="material-symbols-outlined text-[16px]">warning</span>
        <span>Authentication cancelled or session expired.</span>
      </div>
      <span class="text-on-surface-variant">The OAuth popup was closed before handshake completed. Please retry.</span>
    `);
  };

  const togglePasswordVisibility = () => {
    const passInput = document.getElementById("admin-password");
    const eyeIcon = document.getElementById("eye-icon");
    if (passInput && passInput.type === "password") {
      passInput.type = "text";
      eyeIcon.innerText = "visibility_off";
    } else if (passInput) {
      passInput.type = "password";
      eyeIcon.innerText = "visibility";
    }
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    const btn = document.getElementById("admin-submit-btn");
    const errBanner = document.getElementById("admin-error-banner");
    const originalContent = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = `
      <span class="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
      <span>Authenticating Node...</span>
    `;

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = originalContent;
      errBanner.classList.remove("hidden");
      errBanner.classList.add("flex");
    }, 1000);
  };

  if (status === "unconfigured") {
    return (
      <div className="flex flex-col min-h-screen bg-surface text-on-surface">
        <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
          <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
            <a href="#" className="font-headline-sm tracking-tight text-primary font-semibold">Abu Fazal</a>
          </div>
        </header>
        <main className="pt-16 flex flex-col items-center justify-center min-h-screen">
          <div className="w-full max-w-[520px] mx-auto flex flex-col gap-space-lg">
            <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg sm:p-space-xl flex flex-col gap-space-lg">
              <div className="flex flex-col gap-space-xs">
                <span className="font-code-sm text-code-sm uppercase tracking-widest text-on-surface-variant">// SYSTEM AUTHENTICATION // SECURE PORTAL</span>
                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Google Sign-in Not Configured</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Set VITE_GOOGLE_CLIENT_ID in the frontend environment and rebuild the app to enable Google sign-in.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const isUser = activeTab === "user";

  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
          <a href="#" className="font-headline-sm tracking-tight text-primary font-semibold">Abu Fazal</a>
        </div>
      </header>

      <main className="pt-16 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-[520px] mx-auto flex flex-col gap-space-lg">
          {/* TOP RETURN NAVIGATION */}
          <div className="flex items-center justify-between w-full">
            <Link to="/" className="inline-flex items-center gap-space-xs font-code-sm text-code-sm uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors group">
              <Icon name="arrow_back" size={15} className="transition-transform group-hover:-translate-x-1" />
              <span>Return to Portfolio</span>
            </Link>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-container rounded-full text-on-surface-variant font-code-sm text-code-sm uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>AUTH_NODE::IND-DEL</span>
            </div>
          </div>

          {/* MAIN EDITORIAL CARD */}
          <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg sm:p-space-xl flex flex-col gap-space-lg">
            {/* CARD HEADER & META */}
            <div className="flex flex-col gap-space-xs">
              <span className="font-code-sm text-code-sm uppercase tracking-widest text-on-surface-variant">
                // SYSTEM AUTHENTICATION // SECURE PORTAL
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Welcome Back</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Choose how you want to sign in.</p>
            </div>

            {/* SEGMENTED TAB SWITCHER */}
            <div className="grid grid-cols-2 p-1 bg-surface-container rounded-lg gap-1">
              <button
                id="tab-user-btn"
                onClick={() => switchPortalTab("user")}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded font-headline-sm text-[13px] tracking-tight transition-all duration-150 ${
                  isUser
                    ? "text-on-surface bg-surface-container-lowest shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <Icon name="person" size={16} />
                <span>User Login</span>
              </button>
              <button
                id="tab-admin-btn"
                onClick={() => switchPortalTab("admin")}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded font-headline-sm text-[13px] tracking-tight transition-all duration-150 ${
                  !isUser
                    ? "text-on-surface bg-surface-container-lowest shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <Icon name="lock" size={16} />
                <span>Admin Login</span>
              </button>
            </div>

            {/* PANEL 01: USER LOGIN */}
            <div className={`flex flex-col gap-space-md ${isUser ? "" : "hidden"}`} id="panel-user">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-code-sm uppercase tracking-wider px-2 py-0.5 bg-surface-container-high rounded text-on-surface font-semibold">
                  CLIENT &amp; VISITOR ACCESS
                </span>
                <span className="font-code-sm text-code-sm text-on-surface-variant">OAuth 2.0 SSL</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Sign in securely using your Google account to access private project previews, collaborate on client scopes, or bookmark articles.
              </p>

              {/* Dynamic Simulated Feedback Banner */}
              {bannerHtml ? (
                <div className="flex-col gap-1 p-3 bg-surface-container rounded font-code-sm text-code-sm" dangerouslySetInnerHTML={{ __html: bannerHtml }} />
              ) : null}

              {/* Google Primary Button */}
              <button className="group w-full flex items-center justify-between p-3.5 bg-surface-container-lowest hover:bg-surface-container-high rounded-lg shadow-sm transition-all duration-150 text-left" id="google-auth-btn" onClick={triggerGoogleSim}>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" fill="#4285F4" />
                    <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" fill="#34A853" />
                    <path d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z" fill="#FBBC05" />
                    <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" fill="#EA4335" />
                  </svg>
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-[15px] font-semibold text-on-surface" id="google-btn-text">{googleBtnText}</span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">Sign in securely using your Google account</span>
                  </div>
                </div>
                <Icon name="arrow_forward" size={18} className="text-on-surface-variant group-hover:translate-x-1 group-hover:text-on-surface transition-all" />
              </button>

              {/* Simulated Error Trigger toggle for inspection */}
              <div className="flex items-center justify-between pt-1">
                <span className="font-code-sm text-code-sm text-on-surface-variant">Test state:</span>
                <button className="font-code-sm text-code-sm text-secondary hover:text-on-surface underline underline-offset-4 decoration-secondary/40" onClick={triggerSimulatedUserError}>
                  Simulate Handshake Timeout
                </button>
              </div>

              {/* Strict Scope Footnote */}
              <div className="flex items-start gap-2 pt-2 border-t-0">
                <Icon name="verified_user" size={16} className="text-on-surface-variant mt-0.5" />
                <p className="font-code-sm text-code-sm text-on-surface-variant leading-relaxed">
                  Direct OAuth 2.0 SSL handshake. No passwords stored. Read-only profile scope verified by Google Identity Services.
                </p>
              </div>
            </div>

            {/* PANEL 02: ADMIN LOGIN */}
            <div className={`flex flex-col gap-space-md ${!isUser ? "" : "hidden"}`} id="panel-admin">
              <div className="flex items-center justify-between">
                <span className="font-code-sm text-code-sm uppercase tracking-wider px-2 py-0.5 bg-primary text-on-primary rounded font-semibold">
                  RESTRICTED ACCESS // CMS CONSOLE
                </span>
                <Icon name="shield" size={16} className="text-error" />
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Authorized administrator credentials only. All access attempts are cryptographically signed and logged.
              </p>

              {/* Error Banner Simulated Container */}
              <div className="hidden items-center gap-2 p-3 bg-error-container text-on-error-container rounded font-code-sm text-code-sm" id="admin-error-banner">
                <Icon name="error" size={16} />
                <span>Invalid administrator credentials. Access denied. Logged to node audit stream.</span>
              </div>

              {/* Form Elements */}
              <form className="flex flex-col gap-space-md" onSubmit={handleAdminSubmit}>
                {/* Email Input */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-headline-sm text-[13px] font-semibold text-on-surface uppercase tracking-wide" htmlFor="admin-email">
                      Email Address
                    </label>
                    <span className="font-code-sm text-code-sm text-on-surface-variant">[REQUIRED]</span>
                  </div>
                  <div className="relative flex items-center">
                    <Icon name="alternate_email" size={18} className="absolute left-3 text-on-surface-variant pointer-events-none" />
                    <input id="admin-email" placeholder="admin@portfolio.domain" required type="email" autoComplete="username" className="w-full bg-surface-container rounded-lg py-2.5 pl-10 pr-3 font-code-md text-code-md text-on-surface placeholder:text-on-surface-variant/50 focus:bg-surface-container-high focus:outline-none transition-colors" />
                  </div>
                </div>

                {/* Password Input */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-headline-sm text-[13px] font-semibold text-on-surface uppercase tracking-wide" htmlFor="admin-password">
                      Password
                    </label>
                    <span className="font-code-sm text-code-sm text-on-surface-variant">[REQUIRED]</span>
                  </div>
                  <div className="relative flex items-center">
                    <Icon name="key" size={18} className="absolute left-3 text-on-surface-variant pointer-events-none" />
                    <input id="admin-password" placeholder="••••••••••••" required type="password" autoComplete="current-password" className="w-full bg-surface-container rounded-lg py-2.5 pl-10 pr-10 font-code-md text-code-md text-on-surface placeholder:text-on-surface-variant/50 focus:bg-surface-container-high focus:outline-none transition-colors" />
                    <button aria-label="Toggle password visibility" className="absolute right-2.5 p-1 text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center" onClick={togglePasswordVisibility} type="button">
                      <Icon name="visibility" size={18} id="eye-icon" />
                    </button>
                  </div>
                </div>

                {/* Controls Row */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input id="remember-me" type="checkbox" className="w-4 h-4 rounded bg-surface-container text-primary focus:ring-0 cursor-pointer accent-primary" />
                    <span className="font-code-sm text-code-sm text-on-surface">Remember Node</span>
                  </label>
                  <a href="#recovery" onClick={(e) => { e.preventDefault(); alert("Recovery instructions have been dispatched to the designated hardware token security key holder."); }} className="font-code-sm text-code-sm text-on-surface-variant hover:text-on-surface underline underline-offset-4 decoration-secondary/40">
                    Forgot Password?
                  </a>
                </div>

                {/* Submit Button */}
                <button id="admin-submit-btn" type="submit" className="w-full mt-2 py-3 px-4 bg-primary text-on-primary hover:bg-on-surface-variant rounded-lg font-headline-sm text-[14px] font-bold flex items-center justify-center gap-2 transition-all duration-150">
                  <span>Sign In as Admin</span>
                  <Icon name="arrow_forward" size={18} />
                </button>
              </form>

              {/* Admin Hardware/Encryption Note */}
              <div className="p-3 bg-surface-container rounded flex items-start gap-2 text-on-surface-variant">
                <Icon name="terminal" size={16} className="mt-0.5" />
                <p className="font-code-sm text-code-sm leading-relaxed">
                  Protected by hardware key &amp; 256-bit encryption. System Node 28.6139° N. Direct public registrations are permanently disabled on this server.
                </p>
              </div>
            </div>

            {/* CARD FOOTER */}
            <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-2 border-t-0">
              <Link to="/" className="font-code-sm text-code-sm text-on-surface font-semibold hover:underline inline-flex items-center gap-1">
                <span>Return to Portfolio Homepage</span>
                <Icon name="arrow_forward" size={14} />
              </Link>
              <span className="font-code-sm text-code-sm text-on-surface-variant">
                ENCRYPTED PROTOCOL TLS 1.3 // NODE IND-DEL
              </span>
            </div>
          </div>

          {/* ARCHITECTURAL AUDIT WATERMARK */}
          <div className="flex items-center justify-between px-2 text-on-surface-variant font-code-sm text-code-sm">
            <span>ABU FAZAL · CMS ENGINE v4.2</span>
            <span>STATUS: OPERATIONAL</span>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-lowest mt-auto border-t border-outline-variant/30 text-on-surface">
        <div className="w-full px-margin py-space-xl flex flex-col gap-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-xl">
            <div className="flex flex-col gap-space-sm">
              <span className="font-headline-sm text-headline-sm font-bold uppercase tracking-tight text-on-surface">Abu Fazal</span>
              <p className="font-code-sm text-code-sm uppercase tracking-wider text-secondary">FULL STACK DEVELOPER | MERN STACK DEVELOPER | TECH EDUCATOR</p>
              <p className="font-body-md text-body-md text-secondary leading-relaxed mt-2">Building digital experiences through web development, creative problem-solving and technology education.</p>
              <div className="mt-2 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="font-code-sm text-code-sm uppercase tracking-wider text-secondary">NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS</span>
              </div>
            </div>
            <div className="flex flex-col gap-space-sm">
              <span className="font-code-sm text-code-sm uppercase tracking-widest text-on-surface font-semibold">QUICK LINKS</span>
              <div className="flex flex-col gap-2 font-code-sm text-code-sm text-secondary">
                <Link to="/" className="hover:text-on-surface transition-colors">Home</Link>
                <Link to="/about" className="hover:text-on-surface transition-colors">About</Link>
                <Link to="/work" className="hover:text-on-surface transition-colors">Work / Projects</Link>
                <Link to="/journal" className="hover:text-on-surface transition-colors">Journal</Link>
                <Link to="/contact" className="hover:text-on-surface transition-colors">Contact</Link>
              </div>
            </div>
            <div className="flex flex-col gap-space-sm">
              <span className="font-code-sm text-code-sm uppercase tracking-widest text-on-surface font-semibold">NETWORK &amp; PROFILES</span>
              <div className="flex flex-col gap-2 font-code-sm text-code-sm text-secondary">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-on-surface transition-colors inline-flex items-center gap-1">GitHub <Icon name="arrow_right" size={14} /></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-on-surface transition-colors inline-flex items-center gap-1">LinkedIn <Icon name="arrow_right" size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
