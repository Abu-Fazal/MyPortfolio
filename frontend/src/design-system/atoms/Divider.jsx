import React, { useEffect, useId, useRef, useState } from "react";

export function Divider({ orientation = "horizontal", className = "" }) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`inline-block w-px self-stretch bg-mono-grey-200 dark:bg-mono-grey-700 ${className}`.trim()}
      />
    );
  }

  return (
    <hr className={`border-0 border-t border-mono-grey-200 dark:border-mono-grey-700 ${className}`.trim()} />
  );
}

function normalizeGradientStops(gradient) {
  if (!gradient) return null;
  if (Array.isArray(gradient.stops) && gradient.stops.length > 0) {
    return gradient.stops;
  }
  if (gradient.from && gradient.to) {
    return [
      { offset: "0%", color: gradient.from, opacity: gradient.fromOpacity ?? 1 },
      { offset: "100%", color: gradient.to, opacity: gradient.toOpacity ?? 1 }
    ];
  }
  return null;
}

/**
 * Global responsive SVG line divider with scroll draw-in and elastic spring interaction.
 */
export function ElasticDivider({
  variant = "faq",
  color,
  opacity,
  gradient,
  strokeWidth = 1,
  position,
  delay = 0,
  className = "",
  style,
  ...props
}) {
  const lineRef = useRef(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const gradientRef = useRef(null);
  const rawGradientId = useId();
  const gradientId = `elastic-line-${rawGradientId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const gradientStops = normalizeGradientStops(gradient);

  const safeStrokeWidth = Math.max(0.5, Number(strokeWidth) || 1);
  const svgHeight = Math.max(1, safeStrokeWidth);
  const centerY = svgHeight / 2;
  const resolvedOpacity =
    opacity !== undefined
      ? opacity
      : gradientStops
        ? 1
        : variant === "faq" && !color
          ? 0.25
          : 1;

  const configRef = useRef({
    baseOpacity: resolvedOpacity,
    baseStroke: safeStrokeWidth,
    svgHeight,
    centerY
  });
  configRef.current = {
    baseOpacity: resolvedOpacity,
    baseStroke: safeStrokeWidth,
    svgHeight,
    centerY
  };

  const spring = useRef({
    width: 100, x: 0, y: 0, anchor: 0.5, vx: 0, vy: 0, va: 0,
    targetX: 0, targetY: 0, targetAnchor: 0.5, frame: 0, time: 0, drag: null
  });
  const [drawn, setDrawn] = useState(false);

  const drawElasticLine = (state) => {
    const path = pathRef.current;
    if (!path) return;
    const { baseOpacity, baseStroke, centerY: cy } = configRef.current;
    const { width, x, y, anchor } = state;
    const point = Math.max(width * 0.035, Math.min(width * 0.965, width * anchor + x));
    const tangent = Math.min(point, width - point) * 0.48;
    path.setAttribute(
      "d",
      `M0,${cy} C${point * 0.42},${cy} ${point - tangent},${cy + y} ${point},${cy + y} C${point + tangent},${cy + y} ${point + (width - point) * 0.58},${cy} ${width},${cy}`
    );
    const tension = Math.min(1, Math.hypot(x, y) / Math.max(70, width * 0.25));
    path.style.strokeWidth = `${baseStroke * (1 - tension * 0.22)}`;
    path.style.opacity = `${baseOpacity + tension * (1 - baseOpacity) * 0.43}`;
  };

  useEffect(() => {
    const line = lineRef.current;
    const state = spring.current;
    if (!line) return undefined;

    let observer = null;
    if (typeof IntersectionObserver === "undefined") {
      setDrawn(true);
    } else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer?.disconnect();
        }
      });
      observer.observe(line);
    }

    const updateSize = () => {
      const nextWidth = Math.max(1, line.clientWidth || line.getBoundingClientRect().width);
      const { svgHeight: viewHeight } = configRef.current;
      state.width = nextWidth;
      svgRef.current?.setAttribute("viewBox", `0 0 ${nextWidth} ${viewHeight}`);
      gradientRef.current?.setAttribute("x2", String(nextWidth));
      drawElasticLine(state);
    };

    updateSize();
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateSize);
    resize?.observe(line);

    return () => {
      observer?.disconnect();
      resize?.disconnect();
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, []);

  useEffect(() => {
    const { svgHeight: viewHeight } = configRef.current;
    svgRef.current?.setAttribute("viewBox", `0 0 ${spring.current.width} ${viewHeight}`);
    gradientRef.current?.setAttribute("x2", String(spring.current.width));
    drawElasticLine(spring.current);
  }, [drawn, resolvedOpacity, safeStrokeWidth]);

  const animate = (time) => {
    const state = spring.current;
    const elapsed = state.time ? Math.min((time - state.time) / 1000, 0.032) : 1 / 60;
    state.time = time;
    const steps = Math.max(1, Math.ceil(elapsed / 0.008));
    const dt = elapsed / steps;
    const stiffness = state.drag ? 260 : 105;
    const damping = state.drag ? 25 : 5.2;
    for (let step = 0; step < steps; step += 1) {
      state.vx += ((state.targetX - state.x) * stiffness - state.vx * damping) * dt;
      state.vy += ((state.targetY - state.y) * stiffness - state.vy * damping) * dt;
      state.va += ((state.targetAnchor - state.anchor) * 180 - state.va * 25) * dt;
      state.x += state.vx * dt;
      state.y += state.vy * dt;
      state.anchor += state.va * dt;
    }
    drawElasticLine(state);
    const moving = Math.abs(state.targetX - state.x) > 0.05 || Math.abs(state.targetY - state.y) > 0.05
      || Math.abs(state.vx) > 0.05 || Math.abs(state.vy) > 0.05
      || Math.abs(state.targetAnchor - state.anchor) > 0.0002 || Math.abs(state.va) > 0.0002;
    if (moving) {
      state.frame = requestAnimationFrame(animate);
    } else {
      state.frame = 0;
      state.time = 0;
      state.x = state.targetX;
      state.y = state.targetY;
      state.anchor = state.targetAnchor;
      state.vx = state.vy = state.va = 0;
      drawElasticLine(state);
    }
  };

  const start = () => {
    const state = spring.current;
    if (!state.frame) state.frame = requestAnimationFrame(animate);
  };

  const isReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const move = (event) => {
    if (isReducedMotion()) return;
    const state = spring.current;
    const rect = event.currentTarget.getBoundingClientRect();
    if (state.drag) {
      if (event.pointerId !== state.drag.id) return;
      const limit = Math.min(320, state.width * 0.55);
      const resistance = (distance, max) => distance / (1 + Math.abs(distance) / max);
      state.targetX = resistance(event.clientX - state.drag.x, Math.max(1, state.width * 0.3));
      state.targetY = state.drag.initialY + resistance(event.clientY - state.drag.y, limit);
    } else {
      if (event.pointerType === "touch") return;
      state.targetAnchor = Math.max(0.035, Math.min(0.965, (event.clientX - rect.left) / Math.max(1, rect.width)));
      state.targetX = 0;
      state.targetY = Math.max(-55, Math.min(55, (event.clientY - rect.top) * 3.2));
    }
    start();
  };

  const pull = (event) => {
    if (isReducedMotion() || event.button !== 0) return;
    const state = spring.current;
    const rect = event.currentTarget.getBoundingClientRect();
    state.targetAnchor = state.anchor = Math.max(0.035, Math.min(0.965, (event.clientX - rect.left) / Math.max(1, rect.width)));
    state.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, initialY: state.y };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
    event.currentTarget.dataset.pulling = "true";
    start();
  };

  const release = (event) => {
    const state = spring.current;
    if (!state.drag || state.drag.id !== event.pointerId) return;
    state.drag = null;
    state.targetX = state.targetY = 0;
    delete event.currentTarget.dataset.pulling;
    start();
  };

  const leave = () => {
    if (spring.current.drag) return;
    spring.current.targetX = spring.current.targetY = 0;
    start();
  };

  const resolvedColor = color || (variant === "border" ? "var(--outline-variant)" : undefined);
  const inlineStyle = {
    ...(resolvedColor ? { "--elastic-line-color": resolvedColor } : {}),
    "--elastic-line-opacity": String(resolvedOpacity),
    "--elastic-line-height": `${safeStrokeWidth}px`,
    "--elastic-line-stroke": String(safeStrokeWidth),
    ...(delay ? { "--elastic-line-delay": `${delay}ms` } : {}),
    ...style
  };

  const classes = [
    "elastic-divider",
    variant === "border" ? "elastic-divider--border" : "",
    position === "top" ? "elastic-divider--top" : "",
    position === "bottom" ? "elastic-divider--bottom" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={lineRef}
      className={classes}
      style={inlineStyle}
      data-drawn={drawn}
      aria-hidden="true"
      onPointerDown={pull}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onPointerLeave={leave}
      {...props}
    >
      <svg ref={svgRef} viewBox={`0 0 100 ${svgHeight}`} preserveAspectRatio="none">
        {gradientStops ? (
          <defs>
            <linearGradient
              ref={gradientRef}
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
            >
              {gradientStops.map((stop, index) => (
                <stop
                  key={`${stop.offset}-${index}`}
                  offset={stop.offset}
                  stopColor={stop.color}
                  stopOpacity={stop.opacity ?? 1}
                />
              ))}
            </linearGradient>
          </defs>
        ) : null}
        <path
          ref={pathRef}
          d={`M0,${centerY} L100,${centerY}`}
          vectorEffect="non-scaling-stroke"
          style={gradientStops ? { stroke: `url(#${gradientId})` } : undefined}
        />
      </svg>
    </div>
  );
}
