import React from "react";
import { SushiIcon } from "./SushiIcon.jsx";

/**
 * Sushi Spinner Atom for accessible inline and section loading states.
 */
export function SushiSpinner({ size = 18, label = "Loading", className = "" }) {
  return (
    <span role="status" aria-label={label} className={`inline-flex items-center ${className}`.trim()}>
      <SushiIcon name="loader" size={size} className="animate-spin text-sushi-red-500" />
    </span>
  );
}
