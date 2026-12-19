import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";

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
    <div className="flex flex-col gap-mono-loose py-mono-loose">
      <section className="flex flex-col gap-mono-base">
        <Text as="h1" scale={900} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Contact
        </Text>
        <Text as="p" scale={500} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          Get in touch for freelance contracts, collaborations, hiring, or questions about the
          portfolio and journal. Include the details that help me understand your needs.
        </Text>
      </section>

      <section className="grid gap-mono-loose sm:grid-cols-2 lg:grid-cols-4" aria-label="Contact channels">
        {contactChannels.map((channel) => (
          <a
            key={channel.title}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex flex-col gap-mono-small rounded-lg border border-mono-grey-200 bg-white p-mono-base shadow-mono-1 transition-colors hover:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mono-coal-100 text-mono-coal-500 dark:bg-mono-coal-900/30 dark:text-mono-coal-200">
              <Icon name={channel.icon} size={20} />
            </span>
            <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              {channel.title}
            </Text>
            <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
              {channel.value}
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              {channel.note}
            </Text>
          </a>
        ))}
      </section>

      <section className="grid gap-mono-loose lg:grid-cols-2" aria-labelledby="contact-form-title">
        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-mono-loose dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Text as="h2" id="contact-form-title" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Send a message
          </Text>
          <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
            Share a short summary of the project, role, or collaboration. More details can follow
            once we understand the scope.
          </Text>
          <Text scale={200} weight="medium" className="text-mono-coal-500 dark:text-white">
            Response time
          </Text>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            Usually within a few business days. Urgent matters can be discussed on WhatsApp.
          </Text>
        </div>

        <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 p-mono-loose dark:border-mono-grey-700">
          <EnquiryForm source="contact" />
        </div>
      </section>

      <section className="flex flex-col gap-mono-base">
        <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Other ways to connect
        </Text>
        <div className="flex flex-wrap gap-mono-small">
          <Link to="/about">
            <Button variant="outline" size="sm">
              About me
            </Button>
          </Link>
          <Link to="/work">
            <Button variant="outline" size="sm">
              View projects
            </Button>
          </Link>
          <Link to="/journal">
            <Button variant="outline" size="sm">
              Read the journal
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
