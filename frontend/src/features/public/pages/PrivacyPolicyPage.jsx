import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";

const sections = [
  {
    title: "Information I collect",
    body: "This portfolio collects contact information only when you submit an enquiry through the form. The data includes your name, email address, subject, message, and the page where you submitted the form. Technical logs such as server timestamps and request details may be stored temporarily to operate and secure the site."
  },
  {
    title: "How I use your information",
    body: "Enquiry details are used to respond to your message, understand the scope of a project or collaboration, and maintain records of communication. They are not used for marketing unless you separately ask me to contact you about a specific opportunity."
  },
  {
    title: "Cookies and local storage",
    body: "The site may use browser storage to remember your theme preference and basic interface state. No advertising or tracking cookies are intentionally added by this portfolio. Third-party links, such as GitHub, LinkedIn, or messaging services, are governed by their own privacy policies."
  },
  {
    title: "Data sharing and retention",
    body: "Enquiry data is not sold or rented. It may be accessed by the site owner for administration and communication, and it may be processed by hosting or email providers needed to run the site. Data is kept only as long as needed for the purpose it was collected for, or as required by law."
  },
  {
    title: "Security",
    body: "Reasonable technical and organizational measures are used to protect data, including server-side validation and secure transport where available. No method of transmission or storage is completely secure, so you should avoid sharing sensitive information unless it is necessary for your request."
  },
  {
    title: "Your choices and rights",
    body: "You can ask what information is held about you, request correction or deletion, or ask for a copy of your enquiry data by contacting me. You can also disable browser storage or leave the site at any time. Requests are handled within a reasonable timeframe."
  },
  {
    title: "Changes to this policy",
    body: "This policy may be updated if the site, data practices, or legal requirements change. The updated version will be published on this page with a revised date."
  }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Privacy Policy
        </SushiText>
        <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          This policy explains what information is collected when you use this portfolio, how it is
          used, and the choices available to you.
        </SushiText>
        <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
          Last updated: December 2026
        </SushiText>
      </section>

      <section className="grid gap-sushi-loose md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
          >
            <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              {section.title}
            </SushiText>
            <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              {section.body}
            </SushiText>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Contact about privacy
        </SushiText>
        <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          For questions, corrections, or deletion requests related to your information, email
          abufazal460@gmail.com with the details needed to identify the request.
        </SushiText>
        <Link to="/contact">
          <SushiButton variant="solid" size="sm">
            Go to contact
          </SushiButton>
        </Link>
      </section>
    </div>
  );
}
