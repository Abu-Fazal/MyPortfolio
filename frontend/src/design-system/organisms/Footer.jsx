import React from "react";
import { ElasticDivider } from "../atoms/Divider.jsx";

export const DEFAULT_FOOTER_NAV_LINKS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work / Projects", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" }
]);

export const DEFAULT_SOCIAL_LINKS = Object.freeze([
  { label: "GitHub", href: "https://github.com/Abu-Fazal", display: "(github.com/Abu-Fazal)" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abu-fazal-1950703a6/", display: "(linkedin.com/in/abu-fazal-1950703a6)" },
  { label: "Instagram", href: "https://www.instagram.com/fazal_shaikh.9/", display: "(@fazal_shaikh.9)" },
  { label: "Fiverr", href: "https://www.fiverr.com/abufazal_460", display: "(fiverr.com/abufazal_460)" }
]);

const footerStyles = `
.beam-footer{position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;background:var(--background);color:var(--on-surface);font-family:inherit;touch-action:pan-y;--bf-accent:var(--primary);--bf-muted:var(--on-surface-variant);--bf-light:color-mix(in srgb,white 92%,var(--on-surface));--bf-shade:color-mix(in srgb,var(--background) 68%,black)}
.beam-footer a{color:inherit;text-decoration:none}
.bf-sky,.bf-wash,.bf-beam,.bf-glow,.bf-grain{position:absolute;inset:0;pointer-events:none}
.bf-sky{z-index:0}
.bf-wash{background:radial-gradient(120% 90% at 8% 0%,color-mix(in srgb,var(--bf-accent) 16%,transparent),transparent 55%),radial-gradient(90% 70% at 92% 8%,color-mix(in srgb,var(--bf-accent) 10%,transparent),transparent 60%)}
.bf-beam{background:linear-gradient(118deg,transparent calc(var(--bf-b,58%) - 15%),color-mix(in srgb,var(--bf-shade) 16%,transparent) calc(var(--bf-b,58%) - 7%),color-mix(in srgb,var(--bf-light) 36%,transparent) calc(var(--bf-b,58%) - 3%),color-mix(in srgb,var(--bf-light) 78%,transparent) calc(var(--bf-b,58%) - .35%),color-mix(in srgb,var(--bf-light) 55%,transparent) calc(var(--bf-b,58%) + .35%),color-mix(in srgb,var(--bf-light) 20%,transparent) calc(var(--bf-b,58%) + 3%),transparent calc(var(--bf-b,58%) + 12%)),linear-gradient(118deg,transparent calc(var(--bf-b,58%) - 25%),color-mix(in srgb,var(--bf-light) 12%,transparent) calc(var(--bf-b,58%) - 12%),transparent calc(var(--bf-b,58%) + 16%))}
.bf-glow{opacity:var(--bf-g,0);background:radial-gradient(circle 20cqw at var(--bf-x,50%) var(--bf-y,50%),color-mix(in srgb,var(--bf-light) 38%,transparent),color-mix(in srgb,var(--bf-light) 13%,transparent) 38%,transparent 75%);transition:opacity .12s}
.bf-beam:before{content:'';position:absolute;inset:0;background:linear-gradient(118deg,transparent calc(var(--bf-b,58%) - 22%),color-mix(in srgb,var(--bf-shade) 28%,transparent) calc(var(--bf-b,58%) - 7%),transparent calc(var(--bf-b,58%) - 1%),transparent calc(var(--bf-b,58%) + 1%),color-mix(in srgb,var(--bf-shade) 22%,transparent) calc(var(--bf-b,58%) + 7%),transparent calc(var(--bf-b,58%) + 20%))}
.bf-grain{opacity:.1;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.bf-rule{position:absolute;inset:0 0 auto;height:1px;z-index:3;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--bf-accent) 55%,transparent) var(--bf-b,58%),transparent)}
.bf-inner{position:relative;z-index:2;box-sizing:border-box;max-width:1120px;margin:auto;padding:clamp(48px,8.5cqw,104px) clamp(20px,6cqw,88px) 0;display:grid;grid-template-columns:minmax(0,1.62fr) minmax(0,.86fr) minmax(0,.86fr);column-gap:clamp(24px,4cqw,48px);row-gap:44px}
.bf-label-wrap{position:relative}
.bf-label{font-size:12px;line-height:1;color:var(--bf-accent);padding-bottom:13px;position:relative;margin:0}
.bf-fade{transition:opacity .9s ease var(--bf-d,0ms),translate .9s cubic-bezier(.2,.7,.1,1) var(--bf-d,0ms)}
.beam-footer[data-seen=false] .bf-fade{opacity:0;translate:0 14px}
.bf-socials,.bf-links{position:relative;z-index:2;list-style:none;margin:0;padding:0;display:flex}
.bf-socials{gap:16px;margin-top:13px;flex-wrap:wrap}
.bf-social{position:relative;width:31px;height:31px;display:grid;place-items:center;border-radius:5px;color:var(--bf-muted)!important;background:linear-gradient(180deg,color-mix(in srgb,var(--on-surface) 9%,transparent),color-mix(in srgb,var(--on-surface) 2.5%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--on-surface) 16%,transparent),inset 0 1px 0 color-mix(in srgb,var(--on-surface) 14%,transparent);transition:translate .35s,background .35s,box-shadow .35s}
.bf-social svg{width:17px;height:17px}
.bf-social:hover,.bf-social:focus-visible{color:var(--on-surface)!important;translate:0 -2px;background:color-mix(in srgb,var(--bf-accent) 15%,var(--background));box-shadow:inset 0 0 0 1px var(--bf-accent)}
.bf-tip{position:absolute;z-index:5;left:50%;top:calc(100% + 9px);translate:-50% -4px;white-space:nowrap;font-size:11px;line-height:1;padding:6px 8px;border-radius:4px;background:var(--primary);color:var(--on-primary);opacity:0;pointer-events:none;transition:opacity .2s,translate .25s}
.bf-social:hover .bf-tip,.bf-social:focus-visible .bf-tip{opacity:1;translate:-50% 0}
.bf-credits{margin-top:21px;font-size:14px;line-height:1.5;color:var(--bf-muted)}
.bf-credits p{margin:0}.bf-credits p+p{margin-top:2px}
.bf-credits a{color:var(--on-surface);text-decoration:underline;text-underline-offset:3px}
.bf-links{margin-top:13px;flex-direction:column}
.bf-link{position:relative;display:inline-flex;align-items:center;gap:8px;padding:6px 0;border:0;background:none;font-family:inherit;font-size:14.5px;line-height:21px;color:var(--bf-muted)!important;cursor:pointer;text-align:left}
.bf-link span{display:inline-block;transition:translate .35s cubic-bezier(.2,.8,.2,1)}
.bf-link:before{content:'';position:absolute;left:0;top:50%;width:6px;height:1px;background:var(--bf-accent);transform:scaleX(0);transform-origin:left;transition:transform .35s}
.bf-link svg{width:12px;height:12px;opacity:0;translate:-6px 0;color:var(--bf-accent);transition:opacity .25s,translate .35s}
.bf-link:hover,.bf-link:focus-visible{color:var(--on-surface)!important}
.bf-link:hover:before,.bf-link:focus-visible:before{transform:scaleX(1)}
.bf-link:hover span,.bf-link:focus-visible span{translate:12px 0}
.bf-link:hover svg,.bf-link:focus-visible svg{opacity:1;translate:10px 0}
.bf-word{position:relative;z-index:1;overflow:hidden;margin-top:clamp(28px,7cqw,96px)}
.bf-word-box{padding:0 clamp(20px,6cqw,88px);max-width:1120px;margin:auto;box-sizing:border-box}
.bf-word-in{display:inline-flex;white-space:nowrap;font-weight:500;line-height:1;letter-spacing:-.045em;user-select:none}
.bf-letter-wrap{display:inline-block;translate:0 0;transition:translate 1.25s cubic-bezier(.16,.84,.2,1) var(--bf-d,0ms)}
.beam-footer[data-seen=false] .bf-letter-wrap{translate:0 85%}
.bf-letter{display:inline-block;cursor:pointer;color:transparent;background-clip:text;-webkit-background-clip:text;background-repeat:no-repeat;background-size:var(--bf-rw) var(--bf-rh);background-position:calc(var(--bf-lx) * -1) calc(var(--bf-ly) * -1);background-image:radial-gradient(circle 22cqw at var(--bf-x,50%) var(--bf-y,50%),color-mix(in srgb,var(--bf-accent) calc(var(--bf-g,0) * 85%),transparent),transparent 70%),linear-gradient(118deg,transparent calc(var(--bf-b,58%) - 9%),color-mix(in srgb,var(--bf-accent) 55%,transparent) calc(var(--bf-b,58%) - 1.5%),color-mix(in srgb,var(--bf-accent) 70%,transparent) var(--bf-b,58%),transparent calc(var(--bf-b,58%) + 8%)),linear-gradient(180deg,color-mix(in srgb,var(--on-surface) 65%,var(--background)) var(--bf-top,0px),color-mix(in srgb,var(--on-surface) 20%,var(--background)) var(--bf-bottom,100%));transition:transform .5s cubic-bezier(.2,.9,.25,1.2),filter .4s;transform-origin:50% 100%}
.bf-letter:hover{transform:translateY(-.045em);filter:brightness(1.2)}
.bf-letter{background-image:radial-gradient(circle 18cqw at var(--bf-x,50%) var(--bf-y,50%),color-mix(in srgb,var(--bf-light) calc(var(--bf-g,0) * 100%),transparent),color-mix(in srgb,var(--bf-light) calc(var(--bf-g,0) * 38%),transparent) 38%,transparent 75%),linear-gradient(118deg,transparent calc(var(--bf-b,58%) - 12%),color-mix(in srgb,var(--bf-light) 35%,transparent) calc(var(--bf-b,58%) - 4%),var(--bf-light) var(--bf-b,58%),color-mix(in srgb,var(--bf-light) 42%,transparent) calc(var(--bf-b,58%) + 2%),transparent calc(var(--bf-b,58%) + 9%)),linear-gradient(180deg,color-mix(in srgb,var(--on-surface) 72%,var(--background)) var(--bf-top,0px),color-mix(in srgb,var(--on-surface) 32%,var(--background)) var(--bf-bottom,100%));-webkit-text-stroke:.35px color-mix(in srgb,var(--on-surface) 18%,transparent);filter:drop-shadow(0 0 calc(var(--bf-hit,0) * 14px) color-mix(in srgb,var(--bf-light) calc(var(--bf-hit,0) * 85%),transparent))}
.bf-letter:hover{filter:brightness(1.35) drop-shadow(0 0 12px color-mix(in srgb,var(--bf-light) 85%,transparent))}
.bf-letter.is-hop{animation:bf-hop .75s cubic-bezier(.2,.8,.2,1)}
@keyframes bf-hop{0%{transform:translateY(0) scale(1)}18%{transform:translateY(.02em) scale(1.06,.9)}45%{transform:translateY(-.14em) scale(.97,1.05)}70%{transform:translateY(.01em) scale(1.02,.97)}100%{transform:translateY(-.045em) scale(1)}}
.bf-foot{position:absolute;inset:auto 0 0;height:34%;z-index:2;pointer-events:none;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--background) 55%,transparent) 55%,var(--background))}
@container (max-width:760px){.bf-inner{grid-template-columns:minmax(0,1fr) minmax(0,1fr);row-gap:40px}.bf-col:first-child{grid-column:1 / -1}}
@media(prefers-reduced-motion:reduce){.beam-footer *,.beam-footer *:after,.beam-footer *:before{animation:none!important;transition:none!important}.beam-footer[data-seen=false] .bf-fade,.beam-footer[data-seen=false] .bf-letter-wrap{opacity:1;translate:none}}
`;

const socialGlyphs = {
  GitHub: <path d="M9 19c-4 1-4-2-6-3m12 6v-4c0-1-.3-2-1-2 3-.4 6-1.5 6-6 0-1.5-.5-2.5-1.5-3.5.3-1 .3-2-.2-3.5 0 0-1.2-.4-4 1.5a14 14 0 0 0-7 0C5.5 2.5 4.3 3 4.3 3c-.5 1.5-.5 2.5-.2 3.5C3 7.5 2.5 8.5 2.5 10c0 4.5 3 5.6 6 6-.7.6-1 1.5-1 2.5V22" />,
  LinkedIn: <><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 10v6m4 0v-6m0 3c0-3.5 4.5-3.5 4.5 0v3"/><circle cx="8" cy="7.5" r=".7"/></>,
  Instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".7"/></>,
  Fiverr: <><circle cx="12" cy="12" r="8.5"/><path d="M13 7h-1c-2 0-3 1-3 3v7m-2-6h7m2 0v6"/></>
};

function FooterSocialIcon({ label }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{socialGlyphs[label] || <circle cx="12" cy="12" r="8"/>}</svg>;
}

function FooterLink({ href, LinkComponent, children, className }) {
  if (href.startsWith("/") && LinkComponent !== "a") {
    return <LinkComponent to={href} className={className}>{children}</LinkComponent>;
  }
  return <a href={href} className={className}>{children}</a>;
}

export function Footer({
  navLinks = DEFAULT_FOOTER_NAV_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  LinkComponent = "a",
  onOpenIssueReport
}) {
  const rootRef = React.useRef(null);
  const wordRef = React.useRef(null);
  const lettersRef = React.useRef(null);
  const lightSamples = React.useRef({ width: 1, height: 1, letters: [] });
  const pointer = React.useRef({ x: 0, y: 0, u: 0.5, inside: false });
  const [seen, setSeen] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const word = "Abu Fazal";
  const year = new Date().getFullYear();

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const box = wordRef.current;
    const inner = lettersRef.current;
    if (!root || !box || !inner) return;
    let frame = 0;
    let alive = true;
    const fit = () => {
      const parent = inner.parentElement;
      const padding = parseFloat(getComputedStyle(parent).paddingLeft) || 0;
      const target = parent.clientWidth - 2 * padding;
      inner.style.fontSize = "100px";
      const measured = inner.offsetWidth;
      const size = measured > 0 ? Math.min(100 * target / measured, target * 0.42) : 0;
      inner.style.fontSize = size + "px";
      const context = document.createElement("canvas").getContext("2d");
      let baseline = 0.8;
      if (context) {
        context.font = "500 100px " + getComputedStyle(inner).fontFamily;
        const metrics = context.measureText(word);
        if (metrics.fontBoundingBoxAscent > 0) baseline = Math.max(0.5, Math.min(1.2, ((100 - metrics.fontBoundingBoxAscent - (metrics.fontBoundingBoxDescent || 0)) / 2 + metrics.fontBoundingBoxAscent) / 100));
      }
      box.style.height = Math.max(0, size * (baseline + 0.14)) + "px";
      const rect = root.getBoundingClientRect();
      const samples = [];
      root.style.setProperty("--bf-rw", rect.width + "px");
      root.style.setProperty("--bf-rh", rect.height + "px");
      inner.querySelectorAll(".bf-letter").forEach((letter, index) => {
        let x = 0;
        let y = 0;
        let node = letter;
        while (node && node !== root) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent;
        }
        letter.style.setProperty("--bf-lx", x + "px");
        letter.style.setProperty("--bf-ly", y + "px");
        samples.push({ element: letter, x: x + letter.offsetWidth / 2, y: y + letter.offsetHeight / 2 });
        if (index === 0) {
          root.style.setProperty("--bf-top", y + "px");
          root.style.setProperty("--bf-bottom", y + size * 0.92 + "px");
        }
      });
      lightSamples.current = { width: Math.max(1, rect.width), height: Math.max(1, root.offsetHeight), letters: samples };
      root.style.setProperty("--bf-rw", root.getBoundingClientRect().width + "px");
      root.style.setProperty("--bf-rh", root.getBoundingClientRect().height + "px");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    fit();
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    document.fonts?.ready.then(() => { if (alive) schedule(); });
    return () => { alive = false; cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    }, { threshold: 0.12 });
    observer.observe(root);
    return () => { observer.disconnect(); media.removeEventListener("change", update); };
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || !visible) return;
    let frame = 0;
    let last = performance.now();
    let time = last / 1000;
    let beam = 58;
    let x = pointer.current.x;
    let y = pointer.current.y;
    let glow = 0;
    const approach = (from, to, k, dt) => to + (from - to) * Math.pow(1 - k, Math.min(dt, 0.1) * 60);
    const tick = (now) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      time += dt;
      const p = pointer.current;
      const idle = 58 + 9 * (0.7 * Math.sin(time * 0.21) + 0.3 * Math.sin(time * 0.077 + 1.3));
      beam = approach(beam, p.inside ? (30 + 52 * Math.max(0, Math.min(1, p.u))) * 0.75 + idle * 0.25 : idle, 0.035, dt);
      x = approach(x, p.x, 0.16, dt);
      y = approach(y, p.y, 0.16, dt);
      glow = approach(glow, p.inside ? 1 : 0, 0.06, dt);
      root.style.setProperty("--bf-b", beam.toFixed(2) + "%");
      root.style.setProperty("--bf-x", x.toFixed(1) + "px");
      root.style.setProperty("--bf-y", y.toFixed(1) + "px");
      root.style.setProperty("--bf-g", glow.toFixed(3));
      const samples = lightSamples.current;
      const beamLength = samples.width * 0.883 + samples.height * 0.469;
      samples.letters.forEach(({ element, x: lx, y: ly }) => {
        const along = (lx * 0.883 + ly * 0.469) / beamLength;
        const beamHit = Math.exp(-Math.pow((along - beam / 100) / 0.045, 2));
        const pointerHit = glow * Math.exp(-Math.pow((lx - x) / (samples.width * 0.14), 2) - Math.pow((ly - y) / (samples.height * 0.24), 2));
        element.style.setProperty("--bf-hit", Math.max(beamHit, pointerHit).toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); root.style.setProperty("--bf-g", "0"); };
  }, [visible, reduced]);

  function onPointer(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, u: rect.width ? (event.clientX - rect.left) / rect.width : 0.5, inside: event.type !== "pointerleave" };
  }

  function hop(event) {
    if (reduced) return;
    const letter = event.currentTarget;
    letter.classList.remove("is-hop");
    void letter.offsetWidth;
    letter.classList.add("is-hop");
  }

  const columns = [
    { title: "Explore", links: [...navLinks, { label: "Books", to: "/books" }, { label: "Notes", to: "/notes" }] },
    { title: "Get in touch", links: [
      { label: "Contact", to: "/contact" },
      { label: "abufazal460@gmail.com", to: "mailto:abufazal460@gmail.com" },
      { label: "+91 9718162907", to: "tel:+919718162907" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      ...(onOpenIssueReport ? [{ label: "Report a Problem", action: "report-issue" }] : [])
    ] }
  ];
  let delay = 0;
  const nextDelay = () => (delay += 70);
  const stagger = () => ({ "--bf-d": `${nextDelay()}ms` });
  const labelGradient = {
    from: "var(--bf-accent)",
    fromOpacity: 0.55,
    to: "var(--bf-accent)",
    toOpacity: 0.28
  };
  const brandLabelDelay = nextDelay();

  return (
    <footer ref={rootRef} className="beam-footer" data-beam-footer="" data-seen={seen || reduced} onPointerMove={onPointer} onPointerEnter={onPointer} onPointerLeave={onPointer}>
      <style>{footerStyles}</style>
      <div className="bf-rule" aria-hidden="true"/>
      <div className="bf-sky" aria-hidden="true"><div className="bf-wash"/><div className="bf-beam"/><div className="bf-glow"/><div className="bf-grain"/></div>
      <div className="bf-inner">
        <div className="bf-col">
          <div className="bf-label-wrap">
            <p className="bf-label" style={{ "--bf-d": `${brandLabelDelay}ms` }}>© {year} Abu Fazal</p>
            <ElasticDivider position="bottom" delay={brandLabelDelay} gradient={labelGradient} />
          </div>
          <ul className="bf-socials">
            {socialLinks.map((social) => <li key={social.label} className="bf-fade" style={stagger()}>
              <a className="bf-social" href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                <FooterSocialIcon label={social.label}/><span className="bf-tip" aria-hidden="true">{social.label}</span>
              </a>
            </li>)}
          </ul>
          <div className="bf-credits">
            <p className="bf-fade" style={stagger()}>Full Stack Developer · Freelance Builder</p>
            <p className="bf-fade" style={stagger()}>Tech Educator · Delhi, India</p>
          </div>
        </div>
        {columns.map((column) => {
          const columnLabelDelay = nextDelay();
          return (
            <nav className="bf-col" key={column.title} aria-label={column.title}>
              <div className="bf-label-wrap">
                <p className="bf-label" style={{ "--bf-d": `${columnLabelDelay}ms` }}>{column.title}</p>
                <ElasticDivider position="bottom" delay={columnLabelDelay} gradient={labelGradient} />
              </div>
              <ul className="bf-links">
                {column.links.map((link) => (
                  <li className="bf-fade" style={stagger()} key={link.to || link.label}>
                    {link.action === "report-issue" ? (
                      <button type="button" onClick={onOpenIssueReport} className="bf-link">
                        <span>{link.label}</span>
                        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5l7-7M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </button>
                    ) : (
                      <FooterLink href={link.to} LinkComponent={LinkComponent} className="bf-link">
                        <span>{link.label}</span>
                        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5l7-7M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </FooterLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </div>
      <div ref={wordRef} className="bf-word">
        <p className="sr-only">{word}</p>
        <div className="bf-word-box"><div ref={lettersRef} className="bf-word-in" aria-hidden="true">
          {Array.from(word).map((letter, index) => <span className="bf-letter-wrap" key={index} style={{ "--bf-d": (260 + index * 75) + "ms" }}>
            <span className="bf-letter" onClick={hop} onAnimationEnd={(event) => event.currentTarget.classList.remove("is-hop")}>{letter === " " ? "\u00a0" : letter}</span>
          </span>)}
        </div></div>
        <div className="bf-foot" aria-hidden="true"/>
      </div>
    </footer>
  );
}
