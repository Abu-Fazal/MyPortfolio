import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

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

export function SushiPagination({ page, totalPages, onPageChange, className = "" }) {
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const numbers = buildPageNumbers(page, totalPages);

  return (
    <nav aria-label="Pagination" className={`flex flex-wrap items-center justify-center gap-sushi-small ${className}`.trim()}>
      <SushiButton variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </SushiButton>

      {numbers.map((item, index) =>
        typeof item === "number" ? (
          <SushiButton
            key={item}
            variant={item === page ? "solid" : "outline"}
            size="sm"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </SushiButton>
        ) : (
          <SushiText key={`${item}-${index}`} scale={200} className="px-sushi-nano text-sushi-grey-400 dark:text-sushi-grey-300">
            …
          </SushiText>
        )
      )}

      <SushiButton variant="outline" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </SushiButton>
    </nav>
  );
}

export default SushiPagination;