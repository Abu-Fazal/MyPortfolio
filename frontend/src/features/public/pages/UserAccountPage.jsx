import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Divider } from "../../../design-system/atoms/Divider.jsx";
import { Modal } from "../../../design-system/molecules/Modal.jsx";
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
  const [deletionRequested, setDeletionRequested] = useState(false);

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
    setDeletionRequested(false);
  }

  function handleConfirmDeletion() {
    const subject = encodeURIComponent("Account deletion request");
    const body = encodeURIComponent(`Please delete the account associated with ${user?.email || "my email address"}.`);
    window.location.href = `mailto:abufazal460@gmail.com?subject=${subject}&body=${body}`;
    setDeletionRequested(true);
    setDeletionPending(false);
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
          <p className="mt-3 font-body-md leading-relaxed text-on-surface-variant">Your likes and comments are saved with your account. Open the journal to view articles and continue the conversation.</p>
          <Link to="/journal" className="mt-4 inline-flex font-code-sm font-semibold uppercase text-primary underline underline-offset-4">Browse journal</Link>
        </section>

        <section aria-labelledby="account-delete-title" className="mt-6 border border-outline-variant p-5 sm:p-7">
          <h2 id="account-delete-title" className="font-serif text-xl font-semibold text-primary">Account deletion</h2>
          <p className="mt-3 font-body-md leading-relaxed text-on-surface-variant">Send a deletion request from your account email. The account will remain active until the request is reviewed.</p>
          {deletionRequested ? <p role="status" className="mt-3 font-body-md text-on-surface-variant">Your email app was opened with a deletion request. Send it to complete the request.</p> : null}
          <Button type="button" variant="outline" className="mt-4" onClick={handleDeleteAccount}>Request account deletion</Button>
        </section>

        <div className="mt-6 flex justify-end">
          <Button type="button" variant="outline" onClick={() => { logout(); navigate("/", { replace: true }); }}>Sign out</Button>
        </div>

        <Modal open={deletionPending} onClose={handleCancelDeletion} title="Request account deletion">
          <p className="font-body-md leading-relaxed text-on-surface-variant">This opens an email addressed to Abu Fazal with your account email included. Your account will not be deleted until the request is reviewed.</p>
          <div className="mt-5 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={handleCancelDeletion}>Cancel</Button>
            <Button type="button" variant="solid" onClick={handleConfirmDeletion}>Continue to email</Button>
          </div>
        </Modal>
      </div>
    </main>
  );
}
