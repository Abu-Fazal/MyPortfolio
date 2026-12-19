import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Input } from "../atoms/Input.jsx";

export function SearchBox({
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
      <span className="pointer-events-none absolute left-3 text-mono-grey-400 dark:text-mono-grey-300">
        <Icon name="search" size={16} />
      </span>

      <Input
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
        <Button
          variant="textOnly"
          size="sm"
          aria-label="Clear search"
          onClick={onClear}
          className="absolute right-1 text-mono-grey-400 hover:text-mono-coal-500 dark:hover:text-white"
        >
          <Icon name="close" size={14} />
        </Button>
      ) : null}
    </div>
  );
}
