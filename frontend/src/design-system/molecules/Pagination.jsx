import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Text } from "../atoms/Text.jsx";

function buildPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const start = Math.max(2, Math.min(current - 1, total - 5));
  const end = Math.min(total - 1, start + 4);
  const numbers = [];

  if (start > 2) {
    numbers.push(1, "start");
  }

  for (let page = start; page <= end; page += 1) {
    numbers.push(page);
  }

  if (end < total - 1) {
    numbers.push("end", total);
  }

  return numbers;
}

export function Pagination({ page, totalPages, onPageChange, className = "" }) {
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const numbers = buildPageNumbers(page, totalPages);

  return (
    <nav aria-label="Pagination" className={`flex flex-wrap items-center justify-center gap-mono-small ${className}`.trim()}>
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </Button>

      {numbers.map((item, index) =>
        typeof item === "number" ? (
          <Button
            key={item}
            variant={item === page ? "solid" : "outline"}
            size="sm"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </Button>
        ) : (
          <Text key={`${item}-${index}`} scale={200} className="px-mono-nano text-mono-grey-400 dark:text-mono-grey-300">
            …
          </Text>
        )
      )}

      <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}

export default Pagination;
