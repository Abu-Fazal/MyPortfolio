import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { FormField } from "../../../design-system/molecules/FormField.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

export default function AdminLoginPage({ embedded = false }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await authApi.loginAdmin({ username, password });
      const data = response.data;
      useAuthStore.getState().setSession({
        user: data.admin,
        role: "admin",
        accessToken: data.accessToken
      });
      navigate("/admin", { replace: true });
    } catch (submitError) {
      setError(submitError?.message || "Admin sign-in failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-space-4">
      {!embedded ? (
        <nav
          aria-label="Choose login type"
          className="grid grid-cols-2 gap-1 rounded-[12px] border border-border-subtle bg-surface-raised p-1"
        >
          <Link
            to="/login"
            data-no-cursor-ring=""
            className="flex min-h-10 items-center justify-center gap-2 rounded-[10px] px-3 text-text-secondary transition-colors hover:text-text"
          >
            <Icon name="user" size={15} />
            <span className="font-headline-sm text-[13px]">User Login</span>
          </Link>
          <span
            aria-current="page"
            className="flex min-h-10 items-center justify-center gap-2 rounded-[10px] border border-accent bg-accent px-3 text-on-accent shadow-md ring-2 ring-accent/30"
          >
            <Icon name="lock" size={15} />
            <span className="font-headline-sm text-[13px]">Admin Login</span>
          </span>
        </nav>
      ) : null}

      <form className="admin-login-form flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
        {!embedded ? (
          <>
            <Text scale={400} weight="semibold" className="text-text">
              Administrator sign in
            </Text>
            <Text scale={300} className="text-text-secondary">
              Use the Admin ID/username and password issued for this portfolio.
            </Text>
          </>
        ) : null}

        <FormField
          id="admin-username"
          label="Admin ID / Username"
          required
          autoComplete="username"
          placeholder="Admin ID, username, or email"
          inputProps={{ className: "h-11 rounded-[10px] border-border-strong bg-surface px-3.5 text-text placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/30" }}
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <FormField
          id="admin-password"
          label="Password"
          required
          type="password"
          autoComplete="current-password"
          placeholder="Enter password"
          inputProps={{ className: "h-11 rounded-[10px] border-border-strong bg-surface px-3.5 text-text placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/30" }}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error ? (
          <Text role="alert" scale={200} weight="medium" className="text-error">
            {error}
          </Text>
        ) : null}

        <div className="pt-1">
          <ThemeCtaButton
            type="submit"
            variant="primary"
            size="md"
            loading={isSubmitting}
            label="Sign In"
            className="w-full"
            data-no-reveal
          />
        </div>
      </form>
    </div>
  );
}
