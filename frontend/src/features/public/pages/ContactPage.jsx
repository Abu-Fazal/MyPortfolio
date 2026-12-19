import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiEnquiryForm } from "../../../design-system/organisms/SushiEnquiryForm.jsx";

const contactChannels = [
  {
    icon: "mail",
    title: "Email",
    value: "abufazal460@gmail.com",
    href: "mailto:abufazal460@gmail.com",
    note: "Best for detailed briefs, contracts, and project discussions."
  },
  {
    icon: "message",
    title: "WhatsApp",
    value: "+91 97181 62907",
    href: "https://wa.me/919718162907",
    note: "Good for quick questions and scheduling a call."
  },
  {
    icon: "github",
    title: "GitHub",
    value: "Abu-Fazal",
    href: "https://github.com/Abu-Fazal",
    note: "Review public code and open-source work."
  },
  {
    icon: "externalLink",
    title: "LinkedIn",
    value: "Abu Fazal",
    href: "https://www.linkedin.com/in/abu-fazal-1950703a6/",
    note: "Useful for full-time roles, internships, and collaborations."
  }
];

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Contact
        </SushiText>
        <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          Get in touch for freelance contracts, collaborations, hiring, or questions about the
          portfolio and journal. Include the details that help me understand your needs.
        </SushiText>
      </section>

      <section className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-4" aria-label="Contact channels">
        {contactChannels.map((channel) => (
          <a
            key={channel.title}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 bg-white p-sushi-base shadow-sushi-1 transition-colors hover:border-sushi-red-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sushi-red-100 text-sushi-red-500 dark:bg-sushi-red-900/30 dark:text-sushi-red-300">
              <SushiIcon name={channel.icon} size={20} />
            </span>
            <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              {channel.title}
            </SushiText>
            <SushiText scale={300} weight="medium" className="text-sushi-coal-500 dark:text-white">
              {channel.value}
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              {channel.note}
            </SushiText>
          </a>
        ))}
      </section>

      <section className="grid gap-sushi-loose lg:grid-cols-2" aria-labelledby="contact-form-title">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
          <SushiText as="h2" id="contact-form-title" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Send a message
          </SushiText>
          <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            Share a short summary of the project, role, or collaboration. More details can follow
            once we understand the scope.
          </SushiText>
          <SushiText scale={200} weight="medium" className="text-sushi-coal-500 dark:text-white">
            Response time
          </SushiText>
          <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            Usually within a few business days. Urgent matters can be discussed on WhatsApp.
          </SushiText>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiEnquiryForm source="contact" />
        </div>
      </section>

      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Other ways to connect
        </SushiText>
        <div className="flex flex-wrap gap-sushi-small">
          <Link to="/about">
            <SushiButton variant="outline" size="sm">
              About me
            </SushiButton>
          </Link>
          <Link to="/work">
            <SushiButton variant="outline" size="sm">
              View projects
            </SushiButton>
          </Link>
          <Link to="/journal">
            <SushiButton variant="outline" size="sm">
              Read the journal
            </SushiButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
