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
    <div className={`inline-flex items-center gap-mono-small ${className}`.trim()} {...props}>
      <span className="inline-flex items-center gap-mono-nano rounded-mono-md bg-mono-coal-500 px-mono-small py-mono-nano text-white">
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
