import React from "react";
import { useNavigate } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

export default function AdminAccountPage() {
  const navigate = useNavigate();
  const profile = useAuthStore((state) => state.user);
  const logoutStore = useAuthStore((state) => state.logout);

  async function handleLogout() {
    try {
      await authApi.logoutAdmin();
    } catch {
      // Clear the local admin session even when the server is unavailable.
    } finally {
      logoutStore();
      navigate("/admin/login", { replace: true });
    }
  }

  const admin = profile;

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Admin Account"
        badge="SETTINGS"
        description="Manage administrator session and account access."
      />

      <div className="grid gap-sushi-base xl:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
          <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Session profile
          </SushiText>
          <div className="flex flex-col gap-sushi-small">
            <SushiText scale={400} className="text-sushi-coal-500 dark:text-white">
              Name: {admin?.name || "Administrator"}
            </SushiText>
            <SushiText scale={300} className="text-sushi-grey-400 dark:text-sushi-grey-300">
              Username: {admin?.username || "-"}
            </SushiText>
            <SushiText scale={300} className="text-sushi-grey-400 dark:text-sushi-grey-300">
              Email: {admin?.email || "-"}
            </SushiText>
            <SushiText scale={300} className="text-sushi-grey-400 dark:text-sushi-grey-300">
              Role: {admin?.role || "admin"}
            </SushiText>
          </div>
          <SushiButton variant="outline" onClick={handleLogout}>
            Sign out
          </SushiButton>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
          <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Security
          </SushiText>
          <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            Admin sessions use isolated JWTs and HttpOnly refresh cookies. Sign out to revoke the current refresh session.
          </SushiText>
          <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            For password rotation, use the deployment administrator console or contact the portfolio administrator.
          </SushiText>
        </div>
      </div>
    </section>
  );
}