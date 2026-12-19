import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiFormField } from "../../../design-system/molecules/SushiFormField.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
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
    <form className="flex flex-col gap-sushi-base" onSubmit={handleSubmit} noValidate>
      <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        Administrator sign in
      </SushiText>
      <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
        Use the Admin ID/username and password issued for this portfolio.
      </SushiText>

      <SushiFormField
        id="admin-username"
        label="Admin ID / Username"
        required
        autoComplete="username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />

      <SushiFormField
        id="admin-password"
        label="Password"
        required
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      {error ? (
        <SushiText role="alert" scale={200} weight="medium" className="text-sushi-red-500">
          {error}
        </SushiText>
      ) : null}

      <div>
        <SushiButton type="submit" size="lg" loading={isSubmitting}>
          Sign in to admin panel
        </SushiButton>
      </div>
    </form>
  );
}