import React from "react";
import { SushiText } from "./SushiText.jsx";

/**
 * Sushi Label Atom using the standardized typography scale and error-state accent.
 */
export function SushiLabel({ htmlFor, required = false, className = "", children, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`inline-flex items-center gap-sushi-nano text-sushi-coal-500 dark:text-white ${className}`.trim()}
      {...props}
    >
      <SushiText scale={200} weight="medium">
        {children}
      </SushiText>
      {required ? (
        <span aria-hidden="true" className="text-sushi-red-500 font-sushi-semibold">
          *
        </span>
      ) : null}
    </label>
  );
}
