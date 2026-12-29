import React, { useEffect } from "react";
import { Button } from "../atoms/Button.jsx";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export function Modal({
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
      className="fixed inset-0 z-modal flex items-center justify-center bg-mono-coal-500/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-[90vh] w-full max-w-2xl flex-col rounded-md border border-mono-grey-200 bg-white shadow-mono-2 dark:border-mono-grey-700 dark:bg-mono-coal-600 ${className}`.trim()}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex items-start justify-between gap-space-3 px-space-6 py-space-3">
          <div className="flex flex-col gap-space-1">
            <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
              {title}
            </Text>
            {description ? (
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                {description}
              </Text>
            ) : null}
          </div>
          <Button variant="textOnly" size="sm" aria-label="Close dialog" onClick={onClose}>
            <Icon name="close" size={16} />
          </Button>
          <div className="absolute inset-x-0 bottom-0 z-[1] text-mono-grey-200 dark:text-mono-grey-700">
            <ElasticDivider color="currentColor" />
          </div>
        </div>

        <div
          data-lenis-prevent=""
          className="flex flex-col gap-space-3 overflow-y-auto overscroll-contain px-space-6 py-space-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
