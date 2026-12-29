import React, { useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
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
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.role);
  const logout = useAuthStore((state) => state.logout);

  const [deletionPending, setDeletionPending] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [signOutPending, setSignOutPending] = useState(false);
  const photoInputRef = useRef(null);
  const activityQuery = useQuery({
    queryKey: ["user-account-activity"],
    queryFn: async () => (await authApi.getCurrentUserActivity()).data,
    enabled: isAuthenticated,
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
    return <Navigate to="/login" replace />;
  }

  async function handleSignOut() {
    setSignOutPending(true);
    try {
      await authApi.logoutUser();
    } catch {
      // Local session state is cleared even if the server session was already gone.
    }
    logout();
    navigate("/", { replace: true });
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

  async function handleProfilePhotoChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowedTypes.includes(file.type)) {
      setPhotoError("Choose a JPG, PNG, WebP, or AVIF image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Profile photos must be 5 MB or smaller.");
      return;
    }

    setPhotoError("");
    setPhotoUploading(true);
    try {
      const signature = await authApi.getProfileImageUploadSignature();
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", signature.apiKey);
      form.append("timestamp", String(signature.timestamp));
      form.append("folder", signature.folder);
      form.append("public_id", signature.publicId);
      form.append("allowed_formats", signature.allowedFormats);
      form.append("transformation", signature.transformation);
      form.append("signature", signature.signature);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
        { method: "POST", body: form }
      );
      const uploadResult = await uploadResponse.json();
      if (!uploadResponse.ok || !uploadResult.public_id) {
        throw new Error(uploadResult?.error?.message || "Profile photo upload failed.");
      }

      const updatedUser = await authApi.updateProfileImage(uploadResult.public_id);
      useAuthStore.getState().setSession({
        user: updatedUser,
        role: "user",
        accessToken: useAuthStore.getState().accessToken
      });
    } catch (uploadError) {
      setPhotoError(uploadError?.message || "Unable to update your profile photo.");
    } finally {
      setPhotoUploading(false);
    }
  }

  return (
    <main className="min-h-screen w-full px-4 pb-12 pt-20 text-text sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-7 flex flex-col items-start gap-2 sm:mb-10">
          <Tag tone="info">ACCOUNT</Tag>
          <Text as="h1" scale={600} weight="semibold" className="theme-gradient-text">
            User Account
          </Text>
          <Text scale={300} className="text-text-secondary">
            Manage your profile, liked articles, and comments.
          </Text>
          <Divider variant="border" position="bottom" className="mt-4" />
        </header>

        <section aria-labelledby="account-profile-title" className="theme-card rounded-[24px] p-4 sm:p-6 lg:p-8">
          <div className="relative z-[2] flex flex-col gap-5 border-b border-border-subtle pb-5 sm:flex-row sm:items-center sm:gap-6 sm:pb-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-surface-raised text-accent sm:h-24 sm:w-24">
              {user?.profileImage ? (
                <img src={user.profileImage} alt={`${user.name || user.email || "User"} profile`} className="h-full w-full object-cover" />
              ) : (
                <span className="font-headline-lg text-3xl font-semibold">{(user?.name || user?.email || "U").slice(0, 1).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h2 id="account-profile-title" className="break-words font-headline-md text-text">{user?.name || "Your profile"}</h2>
              <p className="mt-1 break-all font-body-md text-text-secondary">{user?.email || ""}</p>
              <p className="mt-2 max-w-xl font-body-sm text-text-muted">Your Google photo appears here until you upload a profile photo of your own.</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
              <ThemeCtaButton
                type="button"
                variant="transparent"
                size="sm"
                pulse={false}
                showArrow={false}
                loading={photoUploading}
                label={user?.profileImage ? "Change photo" : "Upload photo"}
                onClick={() => photoInputRef.current?.click()}
                data-no-reveal
              />
              <span className="font-body-sm text-text-muted">JPG, PNG, WebP, or AVIF · 5 MB max</span>
            </div>
            <input ref={photoInputRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={handleProfilePhotoChange} />
          </div>
          {photoError ? <p role="alert" className="relative z-[2] mt-3 font-body-sm text-error">{photoError}</p> : null}
          <div className="relative z-[2] mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {profileSections.map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-[12px] border border-border-subtle bg-surface-raised p-4">
                <Icon name={item.icon} size={18} />
                <div className="min-w-0">
                  <p className="font-code-sm uppercase text-text-muted">{item.label}</p>
                  <p className="mt-1 break-words font-body-md text-text">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="account-activity-title" className="theme-card mt-5 rounded-[24px] p-4 sm:mt-6 sm:p-6 lg:p-7">
          <h2 id="account-activity-title" className="theme-gradient-text relative z-[2] font-serif text-xl font-semibold">Journal activity</h2>
          {activityQuery.isLoading ? <p className="relative z-[2] mt-3 font-body-md text-text-secondary">Loading your activity…</p> : null}
          {activityQuery.isError ? (
            <div className="relative z-[2] mt-3">
              <p role="alert" className="font-body-md text-text-secondary">Unable to load your journal activity.</p>
              <ThemeCtaButton
                type="button"
                variant="inverse"
                size="sm"
                pulse={false}
                showArrow={false}
                label="Retry"
                className="mt-3"
                onClick={() => activityQuery.refetch()}
                data-no-reveal
              />
            </div>
          ) : null}
          {!activityQuery.isLoading && !activityQuery.isError ? (
            <div className="relative z-[2] mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-code-sm font-semibold uppercase text-text">Liked articles</h3>
                {activityQuery.data?.likedArticles?.length ? (
                  <ul className="mt-3 flex flex-col gap-3">
                    {activityQuery.data.likedArticles.map((article) => (
                      <li key={article._id} className="rounded-[12px] border border-border-subtle bg-surface-raised p-4">
                        <Link to={`/journal/${article.slug}`} className="font-body-md font-semibold text-accent underline underline-offset-4">{article.title}</Link>
                        {article.excerpt ? <p className="mt-2 line-clamp-2 font-body-sm text-text-secondary">{article.excerpt}</p> : null}
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-3 font-body-sm text-text-muted">You have not liked any articles yet.</p>}
              </div>
              <div>
                <h3 className="font-code-sm font-semibold uppercase text-text">Your comments</h3>
                {activityQuery.data?.comments?.length ? (
                  <ul className="mt-3 flex flex-col gap-3">
                    {activityQuery.data.comments.map((comment) => (
                      <li key={comment.id} className="rounded-[12px] border border-border-subtle bg-surface-raised p-4">
                        <Link to={`/journal/${comment.post.slug}`} className="font-body-sm font-semibold text-accent underline underline-offset-4">{comment.post.title}</Link>
                        <p className="mt-2 line-clamp-3 font-body-sm text-text-secondary">{comment.content}</p>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-3 font-body-sm text-text-muted">You have not commented on any articles yet.</p>}
              </div>
            </div>
          ) : null}
        </section>

        <section aria-labelledby="account-delete-title" className="theme-card mt-5 rounded-[24px] p-4 sm:mt-6 sm:p-6 lg:p-7">
          <h2 id="account-delete-title" className="relative z-[2] font-serif text-xl font-semibold text-text">Account deletion</h2>
          <p className="relative z-[2] mt-3 font-body-md leading-relaxed text-text-secondary">Deleting your account starts immediately and cannot be undone. All active sessions and refresh tokens are revoked, your newsletter subscription is cancelled, and your likes are deleted with affected like counts recalculated. Your comments and replies remain visible with the author shown as Deleted User, and moderation history is preserved.</p>
          {deleteAccountMutation.isError ? <p role="alert" className="relative z-[2] mt-3 font-body-sm text-error">{deleteAccountMutation.error?.message || "Unable to delete your account. Please try again."}</p> : null}
          <ThemeCtaButton
            type="button"
            variant="inverse"
            size="sm"
            pulse={false}
            showArrow={false}
            label="Request account deletion"
            className="relative z-[2] mt-4"
            onClick={handleDeleteAccount}
            data-no-reveal
          />
        </section>

        <div className="mt-6 flex justify-end">
          <ThemeCtaButton
            type="button"
            variant="transparent"
            size="md"
            pulse={false}
            loading={signOutPending}
            label="Sign out"
            onClick={handleSignOut}
            data-no-reveal
          />
        </div>

        <Modal open={deletionPending} onClose={handleCancelDeletion} title="Confirm account deletion">
          <p className="font-body-md leading-relaxed text-on-surface-variant">This is your final confirmation. Deleting your account takes effect immediately: all sessions will be revoked, your newsletter subscription will be cancelled, and your likes will be removed with like counts recalculated. Your comments and replies will stay visible as Deleted User, and moderation history will be preserved.</p>
          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <ThemeCtaButton
              type="button"
              variant="inverse"
              size="sm"
              pulse={false}
              showArrow={false}
              label="Cancel"
              onClick={handleCancelDeletion}
              disabled={deleteAccountMutation.isPending}
              data-no-reveal
            />
            <ThemeCtaButton
              type="button"
              variant="primary"
              size="sm"
              pulse={false}
              showArrow={false}
              label="Permanently delete account"
              onClick={handleConfirmDeletion}
              loading={deleteAccountMutation.isPending}
              data-no-reveal
            />
          </div>
        </Modal>
      </div>
    </main>
  );
}
