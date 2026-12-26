import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { HoverEffect } from "../../components/ui/card-hover-effect.jsx";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { selectionAttributes } from "../../shared/store/ui.store.js";

export function TiltCard({ children, maxTilt = 26, shine = 0.3 }) {
  if (!React.isValidElement(children)) return children;

  function move(event) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    card.dataset.tiltActive = "true";
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * maxTilt}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * maxTilt}deg`);
    card.style.setProperty("--tilt-light-x", `${x * 100}%`);
    card.style.setProperty("--tilt-light-y", `${y * 100}%`);
  }

  function reset(event) {
    const card = event.currentTarget;
    card.removeAttribute("data-tilt-active");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  }

  return React.cloneElement(children, {
    className: `${children.props.className || ""} tilt-card`.trim(),
    style: { ...children.props.style, "--tilt-shine": Math.min(1, Math.max(0, shine)) },
    onPointerMove: (event) => { children.props.onPointerMove?.(event); move(event); },
    onPointerLeave: (event) => { children.props.onPointerLeave?.(event); reset(event); },
    onPointerCancel: (event) => { children.props.onPointerCancel?.(event); reset(event); }
  });
}

export function CardHoverEffect(props) {
  return <HoverEffect highlightClassName="contact-card-highlight rounded-2xl shadow-lg" {...props} />;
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

export function ScrollWordText({ text }) {
  const sectionRef = useRef(null);
  const wordsRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const words = Array.from(wordsRef.current?.querySelectorAll("[data-scroll-word]") || []);
    if (!section || !words.length) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let visibility = null;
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
      const elapsed = lastTime ? Math.min(50, time - lastTime) : 16;
      lastTime = time;
      visibility = visibility === null || motionPreference.matches
        ? target
        : visibility + (target - visibility) * (1 - Math.exp(-elapsed / 85));
      if (Math.abs(target - visibility) < 0.001) visibility = target;

      words.forEach((word, index) => {
        const variation = variations[index];
        const visible = clampUnit((visibility - variation.delay) / (1 - variation.delay));
        const scatter = 1 - visible;
        word.style.transform = `translate3d(${variation.x * Math.min(width, 1500) * scatter}px, ${variation.y * height * scatter}px, 0) rotateX(${variation.pitch * scatter}deg) rotateZ(${variation.rotation * scatter}deg) scale(${1 + variation.scale * scatter})`;
        word.style.opacity = String(1 - scatter * 0.94);
      });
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
  }, [text]);

  return (
    <section ref={sectionRef} className="scroll-word-text" data-no-reveal>
      <div className="scroll-word-text__stage">
        <p className="scroll-word-text__copy">
          <span className="scroll-word-text__accessible">{text}</span>
          <span ref={wordsRef} aria-hidden="true">
            {text.split(/\s+/).map((word, index) => (
              <React.Fragment key={`${index}-${word}`}>
                {index > 0 && " "}<span className="scroll-word-text__word" data-scroll-word>{word}</span>
              </React.Fragment>
            ))}
          </span>
        </p>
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
        <h2 id={`${id}-title`} className="home-faq__title">FAQ</h2>
        <div className="home-faq__items">
          {items.map((item, index) => {
            const open = openId === item.id;
            const panelId = `${id}-panel-${index}`;
            const buttonId = `${id}-button-${index}`;
            return (
              <div className="home-faq__item" key={item.id} data-open={open}>
                <ElasticDivider />
                <h3 className="home-faq__question">
                  <button id={buttonId} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenId(open ? null : item.id)}>
                    <span>{item.question}</span><span className="home-faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="home-faq__answer" role="region" aria-labelledby={buttonId} aria-hidden={!open}>
                  <div className="home-faq__answer-clip"><div className="home-faq__answer-text">
                    {item.answer.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                  </div></div>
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

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const top = container.getBoundingClientRect().top;
      const titleTop = title.getBoundingClientRect().top;
      let moving = false;
      words.forEach((word, index) => {
        const target = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (height - titleTop) / (height * 0.3) - index * 0.12));
        const previous = wordValues[index] ?? target;
        const value = reducedMotion.matches || Math.abs(target - previous) < 0.001
          ? target : previous + (target - previous) * 0.22;
        wordValues[index] = value;
        word.style.setProperty("--word-y", `${(1 - value) * 110}%`);
        if (Math.abs(target - value) >= 0.001) moving = true;
      });
      cards.forEach((card, index) => {
        const cardTop = top + card.offsetTop;
        const progress = Math.max(0, Math.min(1, (height - cardTop) / (height * 0.68)));
        const target = reducedMotion.matches ? 1 : progress * progress * (3 - 2 * progress);
        const previous = values[index] ?? target;
        const value = reducedMotion.matches || Math.abs(target - previous) < 0.001
          ? target : previous + (target - previous) * 0.22;
        values[index] = value;
        const direction = index % 2 === 0 ? -1 : 1;
        const remaining = 1 - value;
        card.style.setProperty("--card-y", `${remaining * 90}px`);
        card.style.setProperty("--card-rotation", `${direction * remaining * 20}deg`);
        card.style.setProperty("--card-scale", `${1 - remaining * 0.06}`);
        if (Math.abs(target - value) >= 0.001) moving = true;
      });
      if (moving) frame = requestAnimationFrame(update);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [testimonials]);

  if (!testimonials?.length) return null;

  return (
    <section id="testimonials" className="home-testimonials" data-no-reveal aria-labelledby="testimonials-title">
      <h2 ref={titleRef} id="testimonials-title" className="home-testimonials__title" aria-label="Trusted by clients">
        {["Trusted", "by", "clients"].map((word) => (
          <span className="home-testimonials__word" key={word} aria-hidden="true"><span>{word}</span></span>
        ))}
      </h2>
      <p className="home-testimonials__note">Sample testimonials</p>
      <div ref={cardsRef} className="home-testimonials__cards">
        {testimonials.map((item) => (
          <article className="home-testimonials__card" key={item.id}>
            <span className="home-testimonials__quote" aria-hidden="true">“</span>
            <blockquote className="home-testimonials__text">“{item.quote}”</blockquote>
            <ElasticDivider color="var(--color-text)" opacity={0.2} className="home-testimonials__rule" />
            <p className="home-testimonials__name">{item.company}</p>
            <p className="home-testimonials__person">{item.name} · {item.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
