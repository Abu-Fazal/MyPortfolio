import { Link } from "react-router-dom";
import { useThemeStore } from "../../shared/store/index.js";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { ProfileCard } from "../molecules/ProfileCard.jsx";
import { CardHoverEffect } from "./ContactCardHoverEffect.jsx";

const SOCIAL_CHANNELS = [
  { icon: "mail", title: "Gmail", description: "Email me directly for projects, collaborations or teaching enquiries.", action: "Send Email", badge: "Direct", email: true, tone: 0 },
  { icon: "message", title: "WhatsApp", description: "Start a direct conversation for project or collaboration discussions.", value: "+91 9718162907", href: "https://wa.me/919718162907", action: "Message on WhatsApp", badge: "Chat", tone: 1 },
  { icon: "linkedin", title: "LinkedIn", description: "Professional profile, experience and updates.", value: "linkedin.com/in/abu-fazal-1950703a6", href: "https://www.linkedin.com/in/abu-fazal-1950703a6/", action: "Visit Profile", badge: "Network", tone: 2 },
  { icon: "github", title: "GitHub", description: "Explore repositories, projects and source code.", value: "github.com/Abu-Fazal", href: "https://github.com/Abu-Fazal", action: "Explore Repositories", badge: "Source", tone: 3 },
  { icon: "instagram", title: "Instagram", description: "Follow updates and behind-the-scenes posts.", value: "@fazal_shaikh.9", href: "https://www.instagram.com/fazal_shaikh.9/", action: "Follow & Connect", badge: "Social", tone: 0 },
  { icon: "briefcase", title: "Fiverr", description: "Freelance web development services on Fiverr.", value: "fiverr.com/abufazal_460", href: "https://www.fiverr.com/abufazal_460", action: "Visit Profile", badge: "Freelance", tone: 1 }
];

function MatrixProfileCard({ tone = 0, children }) {
  const theme = useThemeStore((state) => state.theme);
  return (
    <ProfileCard
      theme={theme === "dark" ? "dark" : "light"}
      radius={20}
      holo={0}
      glare={0.18}
      tiltStrength={8}
      parallax={5}
      intro
      showUserInfo={false}
      className={`platform-matrix-card platform-matrix-card--tone-${tone}`}
    >
      {children}
    </ProfileCard>
  );
}

export function PlatformMatrix({ email }) {
  const items = [
    ...SOCIAL_CHANNELS.map((channel) => ({
      ...channel,
      value: channel.email ? email : channel.value,
      href: channel.email ? `mailto:${email}` : channel.href
    })),
    { title: "Portfolio / Work", kind: "archive", tone: 2, badge: "Featured" },
    { title: "Resume", kind: "resume", tone: 3, badge: "PDF" }
  ];

  return (
    <CardHoverEffect
      bare
      items={items}
      highlightClassName="contact-card-highlight rounded-[28px] shadow-lg"
      className="-mx-1 grid grid-cols-1 gap-2 py-0 sm:-mx-2 sm:grid-cols-2 sm:gap-2.5 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 xl:gap-3"
      renderItem={(channel) => {
        if (channel.kind === "archive") {
          return (
            <MatrixProfileCard tone={channel.tone}>
              <article className="relative flex h-full min-h-52 min-w-0 flex-1 flex-col p-4 sm:p-5 md:min-h-60 xl:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="platform-matrix-card__icon">
                    <Icon name="folderOpen" size={20} />
                  </span>
                  <span className="platform-matrix-card__tag">{channel.badge}</span>
                </div>
                <div className="mt-4 min-w-0">
                  <h3 className="font-sans text-[17px] font-semibold leading-snug tracking-tight text-text">
                    Portfolio / Work
                  </h3>
                  <p className="mt-0.5 truncate font-code-sm text-text-muted">/work</p>
                </div>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-text-secondary">
                  Explore projects, case studies and live websites.
                </p>
                <div className="mt-5 flex flex-col gap-3.5">
                  <span aria-hidden="true" className="platform-matrix-card__divider" />
                  <ThemeCtaButton
                    as={Link}
                    to="/work"
                    variant="inverse"
                    size="sm"
                    pulse={false}
                    label="Explore My Work"
                    className="relative z-[2] w-full justify-between"
                    data-no-reveal
                  />
                </div>
              </article>
            </MatrixProfileCard>
          );
        }

        if (channel.kind === "resume") {
          return (
            <MatrixProfileCard tone={channel.tone}>
              <article className="relative flex h-full min-h-52 min-w-0 flex-1 flex-col p-4 sm:p-5 md:min-h-60 xl:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="platform-matrix-card__icon">
                    <Icon name="fileText" size={20} />
                  </span>
                  <span className="platform-matrix-card__tag">{channel.badge}</span>
                </div>
                <div className="mt-4 min-w-0">
                  <h3 className="font-sans text-[17px] font-semibold leading-snug tracking-tight text-text">
                    Resume
                  </h3>
                  <p className="mt-0.5 truncate font-code-sm text-text-muted">Career Snapshot</p>
                </div>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-text-secondary">
                  A quick overview of my skills, projects and teaching experience.
                </p>
                <div className="mt-5 flex flex-col gap-3.5">
                  <span aria-hidden="true" className="platform-matrix-card__divider" />
                  <ThemeCtaButton
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="inverse"
                    size="sm"
                    pulse={false}
                    label="View Resume"
                    className="relative z-[2] w-full justify-between"
                    data-no-reveal
                  />
                </div>
              </article>
            </MatrixProfileCard>
          );
        }

        return (
          <MatrixProfileCard tone={channel.tone}>
            <article className="relative flex h-full min-h-52 min-w-0 flex-1 flex-col p-4 sm:p-5 md:min-h-60 xl:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="platform-matrix-card__icon">
                  <Icon name={channel.icon} size={20} />
                </span>
                <span className="platform-matrix-card__tag">{channel.badge}</span>
              </div>
              <div className="mt-4 min-w-0">
                <h3 className="font-sans text-[17px] font-semibold leading-snug tracking-tight text-text">
                  {channel.title}
                </h3>
                <p className="mt-0.5 truncate font-code-sm text-text-muted" title={channel.value}>
                  {channel.value}
                </p>
              </div>
              <p className="mt-3 flex-1 font-body-md leading-relaxed text-text-secondary">
                {channel.description}
              </p>
              <div className="mt-5 flex flex-col gap-3.5">
                <span aria-hidden="true" className="platform-matrix-card__divider" />
                <ThemeCtaButton
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  variant="inverse"
                  size="sm"
                  pulse={false}
                  label={channel.action}
                  className="relative z-[2] w-full justify-between"
                  data-no-reveal
                />
              </div>
            </article>
          </MatrixProfileCard>
        );
      }}
    />
  );
}
