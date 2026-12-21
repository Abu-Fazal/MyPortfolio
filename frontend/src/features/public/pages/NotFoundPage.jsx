import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-mono-base py-mono-loose">
      <Tag tone="exclusive">404</Tag>
      <Text as="h1" scale={900} weight="semibold" className="text-mono-coal-500 dark:text-white">
        404 — Page Not Found
      </Text>
      <Text scale={500} className="max-w-2xl text-mono-grey-500 dark:text-mono-grey-300">
        The page you are looking for does not exist, was moved, or the link is incorrect. Use one of
        the links below to continue exploring the portfolio.
      </Text>

      <div className="flex flex-wrap gap-mono-small">
        <Link to="/">
          <Button variant="solid">
            <Icon name="arrowLeft" size={16} />
            Go home
          </Button>
        </Link>
        <Link to="/work">
          <Button variant="outline">View work</Button>
        </Link>
        <Link to="/journal">
          <Button variant="outline">Read the journal</Button>
        </Link>
        <Link to="/contact">
          <Button variant="coalOutline">Contact me</Button>
        </Link>
      </div>
    </div>
  );
}
