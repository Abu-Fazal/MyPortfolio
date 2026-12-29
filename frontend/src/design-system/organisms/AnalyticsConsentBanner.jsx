import React from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Text } from "../atoms/Text.jsx";
import { setAnalyticsConsent, useAnalyticsConsent } from "../../shared/utils/analytics-consent.js";

export function AnalyticsConsentBanner() {
  const choice = useAnalyticsConsent();
  if (choice !== "unknown") return null;

  return (
    <aside className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-3xl flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-white p-space-4 shadow-mono-3 dark:border-mono-grey-700 dark:bg-mono-coal-600 sm:flex-row sm:items-center sm:justify-between sm:p-space-5" aria-label="Analytics preferences">
      <div className="flex flex-col gap-space-1">
        <Text as="h2" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">Help improve this site</Text>
        <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">Allow anonymous page, section, and click analytics? You can change this choice in the privacy policy.</Text>
        <Link to="/privacy-policy" className="text-sm text-primary underline underline-offset-2">Privacy policy</Link>
      </div>
      <div className="flex shrink-0 gap-2.5">
        <ThemeCtaButton
          type="button"
          variant="inverse"
          size="sm"
          pulse={false}
          showArrow={false}
          label="Reject"
          onClick={() => setAnalyticsConsent("rejected")}
          data-no-reveal
        />
        <ThemeCtaButton
          type="button"
          variant="primary"
          size="sm"
          pulse={false}
          showArrow={false}
          label="Allow"
          onClick={() => setAnalyticsConsent("accepted")}
          data-no-reveal
        />
      </div>
    </aside>
  );
}
