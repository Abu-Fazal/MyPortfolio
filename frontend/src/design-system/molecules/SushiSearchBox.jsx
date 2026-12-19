import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiInput } from "../atoms/SushiInput.jsx";

/**
 * Sushi Search Box Molecule implementing leading search icon, input, and clear button.
 */
export function SushiSearchBox({
  value = "",
  onChange,
  onClear,
  placeholder = "Search...",
  ariaLabel = "Search",
  className = "",
  ...props
}) {
  const hasValue = typeof value === "string" && value.length > 0;

  return (
    <div className={`relative flex items-center w-full ${className}`.trim()}>
      <span className="pointer-events-none absolute left-3 text-sushi-grey-400 dark:text-sushi-grey-300">
        <SushiIcon name="search" size={16} />
      </span>

      <SushiInput
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        state={hasValue ? "active" : "default"}
        className="pl-9 pr-9"
        {...props}
      />

      {hasValue && onClear ? (
        <SushiButton
          variant="textOnly"
          size="sm"
          aria-label="Clear search"
          onClick={onClear}
          className="absolute right-1 text-sushi-grey-400 hover:text-sushi-coal-500 dark:hover:text-white"
        >
          <SushiIcon name="close" size={14} />
        </SushiButton>
      ) : null}
    </div>
  );
}
