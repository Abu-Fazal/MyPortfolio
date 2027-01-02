import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { HoverEffect } from "../../components/ui/card-hover-effect.jsx";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { TiltCard } from "../atoms/TiltCard.jsx";
import { selectionAttributes } from "../../shared/store/ui.store.js";

export { TiltCard };

export function CardHoverEffect({
  highlightClassName = "contact-card-highlight rounded-[24px] shadow-lg",
  ...props
}) {
  return <HoverEffect highlightClassName={highlightClassName} {...props} />;
}

export { CardHoverEffect as ContactCardHoverEffect };

const clampUnit = (value) => Math.min(1, Math.max(0, value));
const smoothStep = (start, end, value) => {
  const t = clampUnit((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};
const wordVariation = (index, channel) => {
  const value = Math.sin((index + 1) * 127.1 + channel * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const PRINCIPLE_NOTES = Object.freeze({
  understand: "Map users, goals, and constraints before writing a single line of code.",
  plan: "Structure architecture, flows, and milestones in clear reviewable steps.",
  build: "Craft clean, responsive interfaces and reliable APIs with intention.",
  test: "Verify edge cases, layouts, and interactions across devices carefully.",
  deploy: "Ship cleanly with environment safety, performance, and polish."
});

function buildPrincipleGroups(text) {
  const rawPhrases = String(text || "")
    .split(/(?<=\.)\s+/)
    .map((phrase) => phrase.trim())
    .filter(Boolean);

  let wordCursor = 0;
  return rawPhrases.map((phrase, index) => {
    const words = phrase.split(/\s+/).filter(Boolean);
    const key = words[0]?.toLowerCase().replace(/[^a-z]/g, "") || String(index);
    const start = wordCursor;
    wordCursor += words.length;
    return {
      index,
      num: String(index + 1).padStart(2, "0"),
      phrase,
      verb: words[0] || phrase,
      detail: words.slice(1).join(" ").replace(/\.$/, ""),
      note: PRINCIPLE_NOTES[key] || phrase,
      words: words.map((word, offset) => ({
        word,
        isVerb: offset === 0,
        globalIndex: start + offset
      }))
    };
  });
}

export function ScrollWordText({ text }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const wordsRef = useRef(null);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [scrollStep, setScrollStep] = useState(0);
  const groups = React.useMemo(() => buildPrincipleGroups(text), [text]);
  const activeStep = hoveredStep !== null ? hoveredStep : scrollStep;
  const activeGroup = groups[activeStep] || groups[0] || null;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const words = Array.from(wordsRef.current?.querySelectorAll("[data-scroll-word]") || []);
    if (!section || !words.length) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let visibility = null;
    let lastRendered = null;
    let lastStep = -1;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const variations = words.map((_, index) => ({
      x: (wordVariation(index, 1) - 0.5) * 0.9,
      y: (wordVariation(index, 2) - 0.5) * 0.75,
      pitch: (wordVariation(index, 3) - 0.5) * 90,
      rotation: (wordVariation(index, 4) - 0.5) * 20,
      scale: (wordVariation(index, 5) - 0.5) * 0.8,
      delay: wordVariation(index, 6) * 0.09
    }));

    const draw = (time) => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const progress = clampUnit((height * 0.85 - bounds.top) / (bounds.height + height * 0.7));
      const target = motionPreference.matches ? 1 : Math.min(
        smoothStep(0, 0.36, progress),
        1 - smoothStep(0.66, 1, progress)
      );
      if (stage) {
        const barProgress = motionPreference.matches ? 1 : clampUnit((progress - 0.08) / 0.78);
        stage.style.setProperty("--scroll-progress", barProgress.toFixed(4));
        if (groups.length > 0) {
          const nextStep = Math.min(groups.length - 1, Math.floor(barProgress * groups.length));
          if (nextStep !== lastStep) {
            lastStep = nextStep;
            setScrollStep(nextStep);
          }
        }
      }
      // Skip all work immediately when off-screen and already settled.
      if ((bounds.bottom < -120 || bounds.top > height + 120) && visibility === target) {
        lastTime = 0;
        return;
      }
      const elapsed = lastTime ? Math.min(50, time - lastTime) : 16;
      lastTime = time;
      visibility = visibility === null || motionPreference.matches
        ? target
        : visibility + (target - visibility) * (1 - Math.exp(-elapsed / 85));
      if (Math.abs(target - visibility) < 0.001) visibility = target;

      if (lastRendered !== visibility) {
        lastRendered = visibility;
        const maxW = Math.min(width, 1500);
        words.forEach((word, index) => {
          const variation = variations[index];
          const visible = clampUnit((visibility - variation.delay) / (1 - variation.delay));
          const scatter = 1 - visible;
          word.style.transform = `translate3d(${(variation.x * maxW * scatter).toFixed(1)}px, ${(variation.y * height * scatter).toFixed(1)}px, 0) scale(${(1 + variation.scale * 0.5 * scatter).toFixed(3)})`;
          word.style.opacity = String((1 - scatter * 0.94).toFixed(3));
        });
      }
      if (visibility !== target) frame = window.requestAnimationFrame(draw);
      else lastTime = 0;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      schedule();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    motionPreference.addEventListener("change", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      words.forEach((word) => {
        word.style.removeProperty("transform");
        word.style.removeProperty("opacity");
      });
    };
  }, [text, groups.length]);

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    stageRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    stageRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section ref={sectionRef} className="scroll-word-text" data-no-reveal>
      <div
        ref={stageRef}
        className="scroll-word-text__stage"
        data-has-focus={hoveredStep !== null ? "true" : "false"}
        onPointerMove={handlePointerMove}
        onMouseLeave={() => setHoveredStep(null)}
      >
        <span className="scroll-word-text__grid" aria-hidden="true" />
        <span className="scroll-word-text__spot" aria-hidden="true" />

        <div className="scroll-word-text__content">
          <span className="scroll-word-text__eyebrow">
            <span className="scroll-word-text__eyebrow-bar" aria-hidden="true" />
            <span>Engineering Principles</span>
          </span>

          <p className="scroll-word-text__copy">
            <span className="scroll-word-text__accessible">{text}</span>
            <span ref={wordsRef} aria-hidden="true">
              {groups.map((group, groupIndex) => {
                const isGroupFocused = hoveredStep === groupIndex;
                return (
                  <React.Fragment key={group.num}>
                    {groupIndex > 0 && " "}
                    <span
                      className="scroll-word-text__phrase"
                      data-focused={isGroupFocused ? "true" : "false"}
                      onMouseEnter={() => setHoveredStep(groupIndex)}
                      onFocus={() => setHoveredStep(groupIndex)}
                      onClick={() => setHoveredStep(hoveredStep === groupIndex ? null : groupIndex)}
                    >
                      {group.words.map((item, wIdx) => (
                        <React.Fragment key={`${group.num}-${wIdx}`}>
                          {wIdx > 0 && " "}
                          <span
                            className={`scroll-word-text__word ${item.isVerb ? "scroll-word-text__word--verb" : "scroll-word-text__word--adverb"}`}
                            data-scroll-word
                          >
                            {item.word}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  </React.Fragment>
                );
              })}
            </span>
          </p>

          {groups.length > 0 && (
            <div className="scroll-word-text__dock">
              <div className="scroll-word-text__steps" role="tablist" aria-label="Engineering principles">
                {groups.map((group, index) => {
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={group.num}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-active={isActive ? "true" : "false"}
                      className="scroll-word-text__step"
                      onMouseEnter={() => setHoveredStep(index)}
                      onFocus={() => setHoveredStep(index)}
                      onClick={() => setHoveredStep(index)}
                    >
                      <span className="scroll-word-text__step-num">{group.num}</span>
                      <span className="scroll-word-text__step-verb">{group.verb}</span>
                    </button>
                  );
                })}
              </div>

              {activeGroup && (
                <div className="scroll-word-text__note" role="tabpanel" aria-live="polite">
                  <span className="scroll-word-text__note-tag">
                    {activeGroup.num} · {activeGroup.verb} {activeGroup.detail}
                  </span>
                  <span className="scroll-word-text__note-text">{activeGroup.note}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <span className="scroll-word-text__progress" aria-hidden="true">
          <span className="scroll-word-text__progress-bar" />
        </span>
      </div>
    </section>
  );
}

export { ElasticDivider };

export function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(null);
  const id = useId();
  if (!items?.length) return null;

  return (
    <section id="faq" className="home-faq" data-no-reveal {...selectionAttributes({ text: "none", element: "none" })} aria-labelledby={`${id}-title`}>
      <div className="home-faq__inner">
        <div className="home-faq__header">
          <div className="home-faq__heading-wrap">
            <span className="intro-heading-eyebrow">
              <span className="intro-heading-eyebrow__bar" aria-hidden="true" />
              <span>Common Questions</span>
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 id={`${id}-title`} className="home-faq__title">FAQ</h2>
              <span className="home-faq__count">{items.length} Questions</span>
            </div>
            <span className="home-faq__rail" aria-hidden="true" />
          </div>
          <p className="home-faq__subtitle">
            Quick answers about services, workflow, technologies, timelines, and how to get started with a project.
          </p>
        </div>

        <div className="home-faq__items">
          {items.map((item, index) => {
            const open = openId === item.id;
            const panelId = `${id}-panel-${index}`;
            const buttonId = `${id}-button-${index}`;
            return (
              <div className="home-faq__item" key={item.id} data-open={open}>
                <ElasticDivider />
                <h3 className="home-faq__question">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="home-faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="home-faq__answer"
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!open}
                >
                  <div className="home-faq__answer-clip">
                    <div className="home-faq__answer-text">
                      {item.answer.map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <ElasticDivider />
        </div>
      </div>
    </section>
  );
}

export function TestimonialCards({ testimonials }) {
  const cardsRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const container = cardsRef.current;
    const title = titleRef.current;
    if (!container || !title) return undefined;
    const cards = [...container.children];
    const values = cards.map(() => null);
    const words = [...title.children];
    const wordValues = words.map(() => null);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let cardOffsets = cards.map((card) => card.offsetTop);

    const measureOffsets = () => {
      cardOffsets = cards.map((card) => card.offsetTop);
    };

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const containerRect = container.getBoundingClientRect();
      const top = containerRect.top;
      const titleTop = title.getBoundingClientRect().top;
      let moving = false;
      words.forEach((word, index) => {
        const target = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (height - titleTop) / (height * 0.3) - index * 0.12));
        const previous = wordValues[index] ?? target;
        const value = reducedMotion.matches || Math.abs(target - previous) < 0.001
          ? target : previous + (target - previous) * 0.22;
        if (wordValues[index] !== value) {
          wordValues[index] = value;
          word.style.setProperty("--word-y", `${(1 - value) * 110}%`);
        }
        if (Math.abs(target - value) >= 0.001) moving = true;
      });
      cards.forEach((card, index) => {
        const cardTop = top + (cardOffsets[index] || 0);
        const progress = Math.max(0, Math.min(1, (height - cardTop) / (height * 0.68)));
        const target = reducedMotion.matches ? 1 : progress * progress * (3 - 2 * progress);
        const previous = values[index] ?? target;
        const value = reducedMotion.matches || Math.abs(target - previous) < 0.001
          ? target : previous + (target - previous) * 0.22;
        if (values[index] !== value) {
          values[index] = value;
          const direction = index % 2 === 0 ? -1 : 1;
          const remaining = 1 - value;
          card.style.setProperty("--card-y", `${remaining * 90}px`);
          card.style.setProperty("--card-rotation", `${direction * remaining * 20}deg`);
          card.style.setProperty("--card-scale", `${1 - remaining * 0.06}`);
        }
        if (Math.abs(target - value) >= 0.001) moving = true;
      });
      if (moving) frame = requestAnimationFrame(update);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const handleResize = () => {
      measureOffsets();
      schedule();
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    reducedMotion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [testimonials]);

  return (
    <section id="testimonials" className="home-testimonials" data-no-reveal aria-labelledby="testimonials-title">
      <div className="home-testimonials__header">
        <span className="about-hero-badge">
          <span className="about-hero-badge__bar" aria-hidden="true" />
          <span>Client Feedback</span>
        </span>
        <h2 ref={titleRef} id="testimonials-title" className="home-testimonials__title" aria-label="Trusted by clients">
          {["Trusted", "by", "clients"].map((word) => (
            <span className="home-testimonials__word" key={word} aria-hidden="true"><span>{word}</span></span>
          ))}
        </h2>
        <span className="home-testimonials__rail" aria-hidden="true" />
        <p className="home-testimonials__sub">
          Words from founders and project leads I have collaborated with across freelance builds and education.
        </p>
      </div>
      {testimonials?.length ? <div ref={cardsRef} className="home-testimonials__cards">
        {testimonials.map((item) => (
          <article className="home-testimonials__card" key={item.id}>
            <span className="home-testimonials__quote" aria-hidden="true">“</span>
            <blockquote className="home-testimonials__text">“{item.quote}”</blockquote>
            <ElasticDivider color="var(--color-text)" opacity={0.2} className="home-testimonials__rule" />
            <p className="home-testimonials__name">{item.company}</p>
            <p className="home-testimonials__person">{item.name} · {item.role}</p>
          </article>
        ))}
      </div> : null}
    </section>
  );
}
