import React from "react";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export function RatingBadge({
  rating = "0.0",
  reviewCount,
  className = "",
  ...props
}) {
  return (
    <div className={`inline-flex items-center gap-space-2 ${className}`.trim()} {...props}>
      <span className="inline-flex items-center gap-space-1 rounded-sm bg-primary px-space-2 py-space-1 text-on-primary">
        <Text scale={100} weight="semibold">
          {rating}
        </Text>
        <Icon name="star" size={12} className="fill-current" />
      </span>

      {reviewCount !== undefined && reviewCount !== null ? (
        <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
          {reviewCount}
        </Text>
      ) : null}
    </div>
  );
}
