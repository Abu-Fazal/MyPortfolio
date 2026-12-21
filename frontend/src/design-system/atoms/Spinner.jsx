import React from "react";
import { Icon } from "./Icon.jsx";

export function Spinner({ size = 18, label = "Loading", className = "" }) {
  return (
    <span role="status" aria-label={label} className={`inline-flex items-center ${className}`.trim()}>
      <Icon name="loader" size={size} className="animate-spin text-mono-coal-500" />
    </span>
  );
}
