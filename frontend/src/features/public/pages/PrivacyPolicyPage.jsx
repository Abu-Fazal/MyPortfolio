import React from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { clearAnalyticsConsent } from "../../../shared/utils/analytics-consent.js";

const sections = [
  {
    title: "Information collected",
    body: "Contact enquiries store your name, email, subject, message, source/page URL, status, and timestamps. Google sign-in stores your Google account ID, name, email, profile image, role/status, and last-login details. Auth sessions store a refresh-token hash, IP address, user-agent, expiry, and revocation details. Journal comments and likes are associated with their authors. Newsletter sign-up stores an email, confirmation time, and a hashed, expiring confirmation token while pending."
  },
  {
    title: "Use and service providers",
    body: "Information is used to answer enquiries, operate sign-in and sessions, moderate comments, send requested newsletter confirmation and moderation email, and keep aggregate site activity reports. Site infrastructure uses Vercel hosting, MongoDB storage, Google sign-in, Cloudinary media storage, and Resend email delivery. These providers process information needed to provide their services under their own terms and privacy policies. Enquiry and account information is not sold."
  },
  {
    title: "Cookies, storage, and analytics",
    body: "The theme preference and analytics choice are stored in browser local storage. Sign-in uses authentication cookies. First-party analytics only starts after you choose Allow; it records event type, page path, optional click/section target, and timestamps, without account IDs, IP addresses, or analytics cookies. Rejecting or withdrawing consent stops future analytics. Analytics records expire after 400 days. No advertising cookies, session recordings, or heatmaps are used. External services you open have their own privacy practices."
  },
  {
    title: "Retention and account deletion",
    body: "Analytics events expire after 400 days. Refresh-session records expire at their configured expiry, normally 30 days for user sessions, and are revoked on logout or account deletion. Newsletter confirmation tokens expire after 24 hours; confirmed newsletter addresses do not currently have an automatic expiry. Enquiry records and other account-related records may be retained for administration because a complete retention schedule has not yet been set. Deleting a user account marks it deleted and revokes active sessions; existing comments and likes are not removed by that action. Contact me to request review of newsletter or enquiry data."
  },
  {
    title: "Files and security",
    body: "Uploaded images are limited to 10 MB and PDFs to 20 MB in the application. Server-side validation, hashed refresh tokens, session revocation, and secure transport where available help protect the service. Avoid sending passwords or sensitive information in enquiry messages. No online service can promise absolute security."
  },
  {
    title: "Your choices and privacy requests",
    body: "You can request access, correction, or deletion review for personal information by contacting me. You may clear local storage or stop using the site. Newsletter subscription currently has no self-service unsubscribe control; email me to request removal. Requests are handled within a reasonable timeframe, subject to applicable legal and operational needs."
  },
  {
    title: "Changes to this policy",
    body: "This policy may be updated if the site, data practices, or legal requirements change. The updated version will be published on this page with a revised date."
  }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-6 px-6 pb-16 pt-24 sm:px-8">
      <section className="flex flex-col gap-space-3">
        <Text as="h1" scale={900} weight="semibold" className="theme-gradient-text w-fit">
          Privacy Policy
        </Text>
        <Text as="p" scale={500} className="max-w-3xl text-text-secondary">
          This policy describes the personal information handled by this portfolio and how to make a privacy request.
        </Text>
        <Text scale={200} className="text-text-muted">
          Last updated: December 27, 2026
        </Text>
      </section>

      <section className="grid gap-space-6 md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="theme-card flex flex-col gap-space-3 rounded-[16px] p-space-6"
          >
            <Text as="h2" scale={600} weight="semibold" className="relative z-[2] text-text">
              {section.title}
            </Text>
            <Text scale={300} className="relative z-[2] text-text-secondary">
              {section.body}
            </Text>
          </article>
        ))}
      </section>

      <section className="theme-card theme-card--feature flex flex-col items-start gap-space-3 p-space-6">
        <Text as="h2" scale={600} weight="semibold" className="theme-gradient-text relative z-[2]">
          Contact about privacy
        </Text>
        <Text scale={300} className="relative z-[2] text-text-secondary">
          For questions, corrections, or deletion requests related to your information, email
          abufazal460@gmail.com with the details needed to identify the request.
        </Text>
        <div className="relative z-[2] flex flex-wrap gap-3 pt-1">
          <ThemeCtaButton
            type="button"
            variant="inverse"
            size="sm"
            pulse={false}
            showArrow={false}
            label="Change analytics choice"
            onClick={clearAnalyticsConsent}
            data-no-reveal
          />
          <ThemeCtaButton
            as={Link}
            to="/contact"
            variant="primary"
            size="sm"
            label="Go to contact"
            data-no-reveal
          />
        </div>
      </section>
    </div>
  );
}
