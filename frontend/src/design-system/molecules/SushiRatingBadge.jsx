import React from "react";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

/**
 * Sushi Rating Badge Molecule displaying rating score pill and optional review count.
 */
export function SushiRatingBadge({
  rating = "0.0",
  reviewCount,
  className = "",
  ...props
}) {
  return (
    <div className={`inline-flex items-center gap-sushi-small ${className}`.trim()} {...props}>
      <span className="inline-flex items-center gap-sushi-nano rounded bg-sushi-teal-500 px-sushi-small py-sushi-nano text-white">
        <SushiText scale={100} weight="semibold">
          {rating}
        </SushiText>
        <SushiIcon name="star" size={12} className="fill-current" />
      </span>

      {reviewCount !== undefined && reviewCount !== null ? (
        <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
          {reviewCount}
        </SushiText>
      ) : null}
    </div>
  );
}
