import React, { useEffect } from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

export function SushiModal({
  open = false,
  onClose,
  title = "",
  description = "",
  children,
  className = ""
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-sushi-coal-500/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-[90vh] w-full max-w-2xl flex-col rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-2 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 ${className}`.trim()}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-sushi-base border-b border-sushi-grey-200 px-sushi-loose py-sushi-base dark:border-sushi-grey-700">
          <div className="flex flex-col gap-sushi-nano">
            <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              {title}
            </SushiText>
            {description ? (
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                {description}
              </SushiText>
            ) : null}
          </div>
          <SushiButton variant="textOnly" size="sm" aria-label="Close dialog" onClick={onClose}>
            <SushiIcon name="close" size={16} />
          </SushiButton>
        </div>

        <div className="flex flex-col gap-sushi-base overflow-y-auto px-sushi-loose py-sushi-loose">
          {children}
        </div>
      </div>
    </div>
  );
}

export default SushiModal;