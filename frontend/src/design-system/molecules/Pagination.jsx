import React from "react";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Text } from "../atoms/Text.jsx";

function buildPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const numbers = [1];
  const start = Math.max(2, Math.min(current - 1, total - 4));
  const end = Math.min(total - 1, start + 3);

  if (start > 2) {
    numbers.push("start");
  }

  for (let page = start; page <= end; page += 1) {
    numbers.push(page);
  }

  if (end < total - 1) {
    numbers.push("end");
  }

  numbers.push(total);
  return numbers;
}

export function Pagination({ page, totalPages, onPageChange, className = "" }) {
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const numbers = buildPageNumbers(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${className}`.trim()}
    >
      <ThemeCtaButton
        type="button"
        variant="inverse"
        size="sm"
        label="Previous"
        showArrow={false}
        pulse={false}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="min-w-[96px]"
      />

      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {numbers.map((item, index) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              data-no-cursor-ring=""
              aria-current={item === page ? "page" : undefined}
              aria-label={`Page ${item}`}
              onClick={() => onPageChange(item)}
              className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 font-code-sm text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                item === page
                  ? "border-accent bg-accent font-bold text-on-accent shadow-md ring-2 ring-accent/35"
                  : "border-border-subtle bg-surface-raised font-medium text-text hover:border-accent hover:text-accent"
              }`}
            >
              {item}
            </button>
          ) : (
            <Text key={`${item}-${index}`} scale={200} className="px-space-1 text-text-muted">
              …
            </Text>
          )
        )}
      </div>

      <ThemeCtaButton
        type="button"
        variant="primary"
        size="sm"
        label="Next"
        showArrow={false}
        pulse={false}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="min-w-[84px]"
      />
    </nav>
  );
}

export default Pagination;
