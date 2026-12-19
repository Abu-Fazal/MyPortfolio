import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-sushi-base py-sushi-loose">
      <SushiTag tone="exclusive">404</SushiTag>
      <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        404 — Page Not Found
      </SushiText>
      <SushiText scale={500} className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300">
        The page you are looking for does not exist, was moved, or the link is incorrect. Use one of
        the links below to continue exploring the portfolio.
      </SushiText>

      <div className="flex flex-wrap gap-sushi-small">
        <Link to="/">
          <SushiButton variant="solid">
            <SushiIcon name="arrowLeft" size={16} />
            Go home
          </SushiButton>
        </Link>
        <Link to="/work">
          <SushiButton variant="outline">View work</SushiButton>
        </Link>
        <Link to="/journal">
          <SushiButton variant="outline">Read the journal</SushiButton>
        </Link>
        <Link to="/contact">
          <SushiButton variant="coalOutline">Contact me</SushiButton>
        </Link>
      </div>
    </div>
  );
}
