import React from "react";

const SCALE_CLASSES = Object.freeze({
  100: "text-mono-100",
  200: "text-mono-200",
  300: "text-mono-300",
  400: "text-mono-400",
  500: "text-mono-500",
  600: "text-mono-600",
  700: "text-mono-700",
  800: "text-mono-800",
  900: "text-mono-900"
});

const WEIGHT_CLASSES = Object.freeze({
  regular: "font-mono-regular",
  medium: "font-mono-medium",
  semibold: "font-mono-semibold",
  bold: "font-mono-bold"
});

export function Text({
  as: Component = "span",
  scale = 400,
  weight = "regular",
  className = "",
  children,
  ...props
}) {
  const scaleClass = SCALE_CLASSES[scale] || SCALE_CLASSES[400];
  const weightClass = WEIGHT_CLASSES[weight] || WEIGHT_CLASSES.regular;

  return (
    <Component className={`${scaleClass} ${weightClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
