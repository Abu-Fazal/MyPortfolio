import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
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
    <section className="flex flex-col gap-mono-loose">
      <AdminPageHeader
        title="Admin Account"
        badge="SETTINGS"
        description="Manage administrator session and account access."
      />

      <div className="grid gap-mono-base xl:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Session profile
          </Text>
          <div className="flex flex-col gap-mono-small">
            <Text scale={400} className="text-mono-coal-500 dark:text-white">
              Name: {admin?.name || "Administrator"}
            </Text>
            <Text scale={300} className="text-mono-grey-400 dark:text-mono-grey-300">
              Username: {admin?.username || "-"}
            </Text>
            <Text scale={300} className="text-mono-grey-400 dark:text-mono-grey-300">
              Email: {admin?.email || "-"}
            </Text>
            <Text scale={300} className="text-mono-grey-400 dark:text-mono-grey-300">
              Role: {admin?.role || "admin"}
            </Text>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Sign out
          </Button>
        </div>

        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Security
          </Text>
          <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
            Admin sessions use isolated JWTs and HttpOnly refresh cookies. Sign out to revoke the current refresh session.
          </Text>
          <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
            For password rotation, use the deployment administrator console or contact the portfolio administrator.
          </Text>
        </div>
      </div>
    </section>
  );
}
