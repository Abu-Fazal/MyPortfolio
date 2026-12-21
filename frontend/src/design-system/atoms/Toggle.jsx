import React from "react";

export function Toggle({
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
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-mono-full border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-mono-coal-500 disabled:opacity-50 disabled:cursor-not-allowed ${
        checked
          ? "bg-mono-coal-500 border-mono-coal-500"
          : "bg-mono-grey-200 border-mono-grey-300 dark:bg-mono-grey-700 dark:border-mono-grey-600"
      } ${className}`.trim()}
      {...props}
    >
      <span
        className={`inline-block h-4 w-4 rounded-mono-full bg-mono-white shadow-mono-1 transition-transform duration-200 ${
          checked ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  );
}
