import React from "react";

/**
 * Sushi Toggle Switch Atom with accessible role="switch" semantics.
 */
export function SushiToggle({
  checked = false,
  onChange,
  disabled = false,
  label = "Toggle option",
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={Boolean(checked)}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-sushi-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
        checked
          ? "bg-sushi-teal-500 border-sushi-teal-500"
          : "bg-sushi-grey-200 border-sushi-grey-300 dark:bg-sushi-grey-700 dark:border-sushi-grey-600"
      } ${className}`.trim()}
      {...props}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-sushi-1 transition-transform ${
          checked ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  );
}
