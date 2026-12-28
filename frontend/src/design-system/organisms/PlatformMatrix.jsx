import { Link } from "react-router-dom";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { ProfileCard } from "../molecules/ProfileCard.jsx";
import { CardHoverEffect } from "./ContactCardHoverEffect.jsx";

const SOCIAL_CHANNELS = [
  { icon: "mail", title: "Gmail", description: "Email me directly for projects, collaborations or teaching enquiries.", action: "Send Email", email: true },
  { icon: "message", title: "WhatsApp", description: "Start a direct conversation for project or collaboration discussions.", value: "+91 9718162907", href: "https://wa.me/919718162907", action: "Message on WhatsApp" },
  { icon: "linkedin", title: "LinkedIn", description: "Professional profile, experience and updates.", value: "linkedin.com/in/abu-fazal-1950703a6", href: "https://www.linkedin.com/in/abu-fazal-1950703a6/", action: "Visit Profile" },
  { icon: "github", title: "GitHub", description: "Explore repositories, projects and source code.", value: "github.com/Abu-Fazal", href: "https://github.com/Abu-Fazal", action: "Explore Repositories", badge: "Source" },
  { icon: "instagram", title: "Instagram", description: "Follow updates and behind-the-scenes posts.", value: "@fazal_shaikh.9", href: "https://www.instagram.com/fazal_shaikh.9/", action: "Follow & Connect" },
  { icon: "briefcase", title: "Fiverr", description: "Freelance web development services on Fiverr.", value: "fiverr.com/abufazal_460", href: "https://www.fiverr.com/abufazal_460", action: "Visit Profile" }
];

function MatrixProfileCard({ children }) {
  return (
    <ProfileCard
      theme="dark"
      radius={16}
      holo={0.9}
      glare={0.55}
      tiltStrength={10}
      parallax={6}
      intro
      showUserInfo={false}
      className="platform-matrix-card"
    >
      {children}
    </ProfileCard>
  );
}

function CodeMark() {
  return (
    <span aria-hidden="true" className="font-code-sm font-semibold text-[color:var(--pc-ink)] opacity-70">
      &lt;/&gt;
    </span>
  );
}

export function PlatformMatrix({ email }) {
  const items = [
    ...SOCIAL_CHANNELS.map((channel) => ({ ...channel, value: channel.email ? email : channel.value, href: channel.email ? `mailto:${email}` : channel.href })),
    { title: "Portfolio / Work", kind: "archive" },
    { title: "Resume", kind: "resume" }
  ];

  return (
    <CardHoverEffect
      bare
      items={items}
      className="-mx-2 grid grid-cols-1 gap-1 py-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2"
      renderItem={(channel) => {
        if (channel.kind === "archive") {
          return (
            <MatrixProfileCard>
              <article className="relative flex h-full min-h-48 flex-1 flex-col p-5 md:min-h-60 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-[color:var(--pc-ink)] md:mb-3 md:h-6 md:w-6 md:rounded-none md:border-0 md:bg-transparent">
                      <Icon name="folder_special" size={20} />
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-[color:var(--pc-ink)]">Portfolio / Work</h3>
                      <p className="font-code-sm text-[color:var(--pc-muted)]">/work</p>
                    </div>
                  </div>
                  <CodeMark />
                </div>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-[color:var(--pc-muted)]">Explore projects, case studies and live websites.</p>
                <div className="relative mt-4 pt-3">
                  <ElasticDivider color="var(--pc-ink)" opacity={0.2} position="top" />
                  <Link to="/work" className="relative z-[2] inline-flex min-h-10 w-full items-center justify-between font-code-sm font-semibold uppercase tracking-wide text-[color:var(--pc-ink)] hover:underline">Explore My Work <Icon name="north_east" size={16} /></Link>
                </div>
              </article>
            </MatrixProfileCard>
          );
        }

        if (channel.kind === "resume") {
          return (
            <MatrixProfileCard>
              <article className="relative flex h-full min-h-48 flex-1 flex-col justify-between p-5 md:min-h-60 md:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-code-sm uppercase tracking-wide text-[color:var(--pc-muted)]">Career Snapshot</p>
                    <CodeMark />
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold text-[color:var(--pc-ink)]">Resume</h3>
                  <p className="mt-2 font-body-md leading-relaxed text-[color:var(--pc-muted)]">A quick overview of my skills, projects and teaching experience.</p>
                </div>
                <div className="relative mt-4 pt-4">
                  <ElasticDivider color="var(--pc-ink)" opacity={0.2} position="top" />
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="relative z-[2] flex min-h-10 items-center justify-between font-code-sm font-semibold uppercase tracking-wide text-[color:var(--pc-ink)] hover:underline">View Resume <Icon name="north_east" size={16} /></a>
                </div>
              </article>
            </MatrixProfileCard>
          );
        }

        return (
          <MatrixProfileCard>
            <article className="relative flex h-full min-h-48 flex-1 flex-col p-5 md:min-h-60 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3 md:block">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-[color:var(--pc-ink)] md:mb-3 md:h-6 md:w-6 md:rounded-none md:border-0 md:bg-transparent"><Icon name={channel.icon} size={20} /></span>
                  <div className="min-w-0"><h3 className="font-sans text-base font-semibold text-[color:var(--pc-ink)]">{channel.title}</h3><p className="truncate font-serif text-sm text-[color:var(--pc-muted)] md:mt-1 md:font-code-sm">{channel.value}</p></div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {channel.badge ? <span className="bg-white/10 px-2 py-1 font-code-sm uppercase text-[color:var(--pc-ink)]">{channel.badge}</span> : null}
                  <CodeMark />
                </div>
              </div>
              <p className="mt-3 flex-1 font-body-md leading-relaxed text-[color:var(--pc-muted)]">{channel.description}</p>
              <div className="relative mt-4 pt-3">
                <ElasticDivider color="var(--pc-ink)" opacity={0.2} position="top" />
                <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined} className="relative z-[2] inline-flex min-h-10 w-full items-center justify-between font-code-sm font-semibold uppercase tracking-wide text-[color:var(--pc-ink)] hover:underline">{channel.action}<Icon name="north_east" size={16} /></a>
              </div>
            </article>
          </MatrixProfileCard>
        );
      }}
    />
  );
}
