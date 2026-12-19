import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

export default function LoginPage() {
  const navigate = useNavigate();
  const buttonRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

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
    } catch (error) {
      setStatus("idle");
      setError(error?.message || "Google sign-in failed. Please try again.");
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

  if (status === "unconfigured") {
    return (
      <SushiStateCard
        state="error"
        title="Google sign-in is not configured"
        description="Set VITE_GOOGLE_CLIENT_ID in the frontend environment and rebuild the app to enable Google sign-in."
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-sushi-base text-center">
      <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        Continue with Google
      </SushiText>
      <SushiText scale={300} className="max-w-md text-sushi-grey-500 dark:text-sushi-grey-300">
        Sign in to like and comment on Journal articles. Your Google account is used only for authentication.
      </SushiText>

      <div ref={buttonRef} className="flex justify-center" />

      {status === "loading" ? (
        <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          Signing you in...
        </SushiText>
      ) : null}

      {status === "error" ? (
        <SushiText role="alert" scale={200} weight="medium" className="text-sushi-red-500">
          {error}
        </SushiText>
      ) : null}

      <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
        By continuing, you agree to the Privacy Policy and agree to receive occasional portfolio updates.
      </SushiText>
    </div>
  );
}