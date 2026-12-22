import React from "react";
import { Text } from "./Text.jsx";

export function Label({ htmlFor, required = false, className = "", children, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`inline-flex items-center gap-space-1 text-mono-coal-500 dark:text-mono-white ${className}`.trim()}
      {...props}
    >
      <Text scale={200} weight="medium">
        {children}
      </Text>
      {required ? (
        <span aria-hidden="true" className="text-mono-coal-500 font-primary font-bold">
          *
        </span>
      ) : null}
    </label>
  );
}
