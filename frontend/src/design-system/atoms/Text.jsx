import React from "react";

const SCALE_CLASSES = Object.freeze({
  100: "text-overline",
  200: "text-body-sm",
  300: "text-body",
  400: "text-body-lg",
  500: "text-h6",
  600: "text-h5",
  700: "text-h4",
  800: "text-h3",
  900: "text-h2"
});

const WEIGHT_CLASSES = Object.freeze({
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold"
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
  const familyClass = /^h[1-6]$/.test(Component) || scale >= 700 ? "font-heading" : "font-body";

  return (
    <Component className={`${familyClass} ${scaleClass} ${weightClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
