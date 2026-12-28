import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { FormField } from "../../../design-system/molecules/FormField.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

export default function AdminLoginPage() {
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
    <form className="admin-login-form flex flex-col gap-space-3" onSubmit={handleSubmit} noValidate>
      <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
        Administrator sign in
      </Text>
      <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
        Use the Admin ID/username and password issued for this portfolio.
      </Text>

      <FormField
        id="admin-username"
        label="Admin ID / Username / Email"
        required
        autoComplete="username"
        placeholder="Enter your admin ID, username, or email"
        inputProps={{ className: "min-h-12 rounded-lg border-mono-grey-200 !bg-white px-4 !text-mono-coal-500 placeholder:!text-mono-grey-300 focus:border-mono-coal-500 focus:ring-2 focus:ring-mono-grey-200" }}
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />

      <FormField
        id="admin-password"
        label="Password"
        required
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        inputProps={{ className: "min-h-12 rounded-lg border-mono-grey-200 !bg-white px-4 !text-mono-coal-500 placeholder:!text-mono-grey-300 focus:border-mono-coal-500 focus:ring-2 focus:ring-mono-grey-200" }}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      {error ? (
        <Text role="alert" scale={200} weight="medium" className="text-mono-coal-500">
          {error}
        </Text>
      ) : null}

      <div className="pt-space-2">
        <Button type="submit" size="lg" loading={isSubmitting} className="w-full rounded-lg py-3 shadow-mono-1">
          Sign in to admin panel
        </Button>
      </div>
    </form>
  );
}
