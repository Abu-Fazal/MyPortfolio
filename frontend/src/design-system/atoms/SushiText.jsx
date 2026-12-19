import React from "react";

const SCALE_CLASSES = Object.freeze({
  100: "text-sushi-100",
  200: "text-sushi-200",
  300: "text-sushi-300",
  400: "text-sushi-400",
  500: "text-sushi-500",
  600: "text-sushi-600",
  700: "text-sushi-700",
  800: "text-sushi-800",
  900: "text-sushi-900"
});

const WEIGHT_CLASSES = Object.freeze({
  regular: "font-sushi-regular",
  medium: "font-sushi-medium",
  semibold: "font-sushi-semibold"
});

/**
 * Sushi Typography Atom implementing the 9-level scale (100-900) and 3 weights (regular, medium, semibold).
 */
export function SushiText({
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
