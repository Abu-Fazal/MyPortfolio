import { Link } from "react-router-dom";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { CardHoverEffect } from "./ContactCardHoverEffect.jsx";

const SOCIAL_CHANNELS = [
  { icon: "mail", title: "Gmail", description: "Email me directly for technical consultation & projects.", action: "Send Email", badge: "Priority", email: true },
  { icon: "message", title: "WhatsApp", description: "Start a direct conversation for fast discussions.", value: "+91 [Phone Configured / On Request]", href: "https://wa.me/", action: "Message on WhatsApp", badge: "Fast response" },
  { icon: "linkedin", title: "LinkedIn", description: "Professional networking, career history, and updates.", value: "linkedin.com/in/abufazal", href: "https://linkedin.com/in/abufazal", action: "Visit Profile" },
  { icon: "github", title: "GitHub", description: "Explore open source repositories, architecture & code.", value: "github.com/abufazal", href: "https://github.com/abufazal", action: "Explore Repositories", badge: "Source" },
  { icon: "instagram", title: "Instagram", description: "Follow design thoughts, tech education & behind-the-scenes.", value: "@abufazal.dev", href: "https://instagram.com/abufazal.dev", action: "Follow & Connect" },
  { icon: "briefcase", title: "Fiverr", description: "Hire me for freelance architecture, full-stack MVPs & audits.", value: "fiverr.com/abufazal", href: "https://fiverr.com/abufazal", action: "Hire Me", badge: "Verified" }
];

export function PlatformMatrix({ email }) {
  const items = [
    ...SOCIAL_CHANNELS.map((channel) => ({ ...channel, value: channel.email ? email : channel.value, href: channel.email ? `mailto:${email}` : channel.href })),
    { title: "Portfolio / Archive", kind: "archive" },
    { title: "Response SLA", kind: "sla" }
  ];

  return (
    <CardHoverEffect
      items={items}
      className="-mx-2 grid grid-cols-1 gap-1 py-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2"
      renderItem={(channel) => {
        if (channel.kind === "archive") {
          return (
            <article className="relative flex min-h-44 flex-col p-4 md:min-h-52 md:p-5">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container md:mb-3 md:h-6 md:w-6 md:rounded-none md:bg-transparent"><Icon name="folder_special" size={20} /></span><div><h3 className="font-sans text-base font-semibold text-primary">Portfolio / Archive</h3><p className="font-code-sm text-on-surface-variant">/work</p></div></div>
              <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">Explore deep case studies, engineering specs &amp; live systems.</p>
              <div className="relative mt-4 pt-3">
                <ElasticDivider variant="border" position="top" />
                <Link to="/work" className="relative z-[2] inline-flex min-h-10 w-full items-center justify-between font-code-sm font-semibold uppercase tracking-wide text-primary hover:underline">Explore My Work <Icon name="north_east" size={16} /></Link>
              </div>
            </article>
          );
        }

        if (channel.kind === "sla") {
          return (
            <article className="relative flex min-h-44 flex-col justify-between rounded-xl bg-primary p-4 text-on-primary md:min-h-52 md:p-5">
              <div><p className="font-code-sm uppercase tracking-wide text-on-primary/70">Response SLA</p><h3 className="mt-2 font-sans text-lg font-semibold">≤ 24 Business Hours</h3><p className="mt-2 font-body-md leading-relaxed text-on-primary/70">All direct queries routed through verified channels receive prioritized response handling.</p></div>
              <div className="relative mt-4 pt-4">
                <ElasticDivider color="var(--on-primary)" opacity={0.2} position="top" />
                <p className="flex items-center gap-2 font-code-sm uppercase tracking-wide text-on-primary/70"><span className="h-1.5 w-1.5 rounded-full bg-on-primary" />Encrypted direct dispatch</p>
              </div>
            </article>
          );
        }

        return (
          <article className="relative flex min-h-44 flex-col p-4 md:min-h-52 md:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3 md:block">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container md:mb-3 md:h-6 md:w-6 md:rounded-none md:bg-transparent"><Icon name={channel.icon} size={20} /></span>
                <div className="min-w-0"><h3 className="font-sans text-base font-semibold text-primary">{channel.title}</h3><p className="truncate font-serif text-sm text-on-surface-variant md:mt-1 md:font-code-sm">{channel.value}</p></div>
              </div>
              {channel.badge ? <span className="shrink-0 bg-surface-container px-2 py-1 font-code-sm uppercase text-on-surface-variant">{channel.badge}</span> : null}
            </div>
            <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">{channel.description}</p>
            <div className="relative mt-4 pt-3">
              <ElasticDivider variant="border" position="top" />
              <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined} className="relative z-[2] inline-flex min-h-10 w-full items-center justify-between font-code-sm font-semibold uppercase tracking-wide text-primary hover:underline">{channel.action}<Icon name="north_east" size={16} /></a>
            </div>
          </article>
        );
      }}
    />
  );
}
