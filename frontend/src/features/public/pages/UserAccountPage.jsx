import React, { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Divider } from "../../../design-system/atoms/Divider.jsx";
import { Modal } from "../../../design-system/molecules/Modal.jsx";
import { authApi } from "../../../services/api/auth.api.js";
import { useAuthStore } from "../../../shared/store/auth.store.js";

function formatMemberSince(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

export default function UserAccountPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, role, logout } = useAuthStore(
    (state) => ({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      role: state.role,
      logout: state.logout
    })
  );

  const [deletionPending, setDeletionPending] = useState(false);
  const activityQuery = useQuery({
    queryKey: ["user-account-activity"],
    queryFn: async () => (await authApi.getCurrentUserActivity()).data,
    retry: false
  });
  const deleteAccountMutation = useMutation({
    mutationFn: () => authApi.deleteCurrentUser(),
    onSuccess: () => {
      logout();
      navigate("/", { replace: true });
    }
  });

  const memberSince = formatMemberSince(user?.createdAt);

  if (!isAuthenticated) {
    navigate("/login", { replace: true });
    return null;
  }

  const profileSections = [
    {
      label: "Name",
      value: user?.name || "Not set",
      icon: "user"
    },
    {
      label: "Email",
      value: user?.email || "Not set",
      icon: "mail"
    },
    {
      label: "Role",
      value: role === "user" ? "Authenticated User" : role,
      icon: "shield"
    },
    {
      label: "Member Since",
      value: memberSince || "Not available",
      icon: "calendar"
    }
  ];

  function handleDeleteAccount() {
    setDeletionPending(true);
  }

  function handleCancelDeletion() {
    setDeletionPending(false);
  }

  function handleConfirmDeletion() {
    setDeletionPending(false);
    deleteAccountMutation.mutate();
  }

  return (
    <main className="w-full bg-surface px-6 pb-16 pt-20 text-on-surface sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-col items-start gap-2">
          <Tag tone="info">ACCOUNT</Tag>
          <Text as="h1" scale={600} weight="semibold" className="text-primary">
            User Account
          </Text>
          <Text scale={300} className="text-on-surface-variant">
            Manage your profile, liked articles, and comments.
          </Text>
          <Divider variant="border" position="bottom" className="mt-4" />
        </header>

        <section aria-labelledby="account-profile-title" className="border border-outline-variant bg-surface-container-low p-5 sm:p-7">
          <h2 id="account-profile-title" className="font-serif text-xl font-semibold text-primary">Profile</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {profileSections.map((item) => (
              <div key={item.label} className="flex items-start gap-3 border border-outline-variant bg-surface p-4">
                <Icon name={item.icon} size={18} />
                <div className="min-w-0">
                  <p className="font-code-sm uppercase text-on-surface-variant">{item.label}</p>
                  <p className="mt-1 break-words font-body-md text-on-surface">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="account-activity-title" className="mt-6 border border-outline-variant p-5 sm:p-7">
          <h2 id="account-activity-title" className="font-serif text-xl font-semibold text-primary">Journal activity</h2>
          {activityQuery.isLoading ? <p className="mt-3 font-body-md text-on-surface-variant">Loading your activity…</p> : null}
          {activityQuery.isError ? (
            <div className="mt-3">
              <p role="alert" className="font-body-md text-on-surface-variant">Unable to load your journal activity.</p>
              <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => activityQuery.refetch()}>Retry</Button>
            </div>
          ) : null}
          {!activityQuery.isLoading && !activityQuery.isError ? (
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-code-sm font-semibold uppercase text-on-surface">Liked articles</h3>
                {activityQuery.data?.likedArticles?.length ? (
                  <ul className="mt-3 flex flex-col gap-3">
                    {activityQuery.data.likedArticles.map((article) => (
                      <li key={article._id} className="border border-outline-variant p-4">
                        <Link to={`/journal/${article.slug}`} className="font-body-md font-semibold text-primary underline underline-offset-4">{article.title}</Link>
                        {article.excerpt ? <p className="mt-2 line-clamp-2 font-body-sm text-on-surface-variant">{article.excerpt}</p> : null}
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-3 font-body-sm text-on-surface-variant">You have not liked any articles yet.</p>}
              </div>
              <div>
                <h3 className="font-code-sm font-semibold uppercase text-on-surface">Your comments</h3>
                {activityQuery.data?.comments?.length ? (
                  <ul className="mt-3 flex flex-col gap-3">
                    {activityQuery.data.comments.map((comment) => (
                      <li key={comment.id} className="border border-outline-variant p-4">
                        <Link to={`/journal/${comment.post.slug}`} className="font-body-sm font-semibold text-primary underline underline-offset-4">{comment.post.title}</Link>
                        <p className="mt-2 line-clamp-3 font-body-sm text-on-surface-variant">{comment.content}</p>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-3 font-body-sm text-on-surface-variant">You have not commented on any articles yet.</p>}
              </div>
            </div>
          ) : null}
        </section>

        <section aria-labelledby="account-delete-title" className="mt-6 border border-outline-variant p-5 sm:p-7">
          <h2 id="account-delete-title" className="font-serif text-xl font-semibold text-primary">Account deletion</h2>
          <p className="mt-3 font-body-md leading-relaxed text-on-surface-variant">Deleting your account disables sign-in and revokes all active sessions. Existing likes and comments remain on their journal posts.</p>
          {deleteAccountMutation.isError ? <p role="alert" className="mt-3 font-body-sm text-on-surface-variant">Unable to delete your account. Please try again.</p> : null}
          <Button type="button" variant="outline" className="mt-4" onClick={handleDeleteAccount}>Request account deletion</Button>
        </section>

        <div className="mt-6 flex justify-end">
          <Button type="button" variant="outline" onClick={() => { logout(); navigate("/", { replace: true }); }}>Sign out</Button>
        </div>

        <Modal open={deletionPending} onClose={handleCancelDeletion} title="Request account deletion">
          <p className="font-body-md leading-relaxed text-on-surface-variant">Your account will be marked deleted and all active sessions will be revoked. Existing likes and comments will remain visible on journal posts.</p>
          <div className="mt-5 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={handleCancelDeletion}>Cancel</Button>
            <Button type="button" variant="solid" onClick={handleConfirmDeletion} loading={deleteAccountMutation.isPending}>Delete account</Button>
          </div>
        </Modal>
      </div>
    </main>
  );
}
