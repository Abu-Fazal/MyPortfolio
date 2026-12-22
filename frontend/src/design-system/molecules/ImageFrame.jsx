import React, { useState } from "react";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export function ImageFrame({
  src = "",
  alt = "",
  frameType = "cover",
  bannerText = "",
  heading = "",
  subText = "",
  aspectClass = "aspect-video",
  className = ""
}) {
  const [failed, setFailed] = useState(false);
  const showNoMedia = !src || failed || frameType === "noMedia";

  return (
    <div
      className={`relative overflow-hidden rounded-md border border-mono-grey-200 bg-mono-grey-100 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600 ${aspectClass} ${className}`.trim()}
    >
      {showNoMedia ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-space-2 p-space-3 text-mono-grey-400 dark:text-mono-grey-300">
          <Icon name="imageOff" size={24} />
          <Text scale={200} weight="medium">
            No Media Available
          </Text>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}

      {bannerText ? (
        <div className="absolute inset-x-0 bottom-0 px-space-3 py-space-1 bg-primary text-on-primary">
          <Text scale={100} weight="medium">
            {bannerText}
          </Text>
        </div>
      ) : null}

      {frameType === "cover" && (heading || subText) ? (
        <div className="absolute inset-x-0 bottom-0 bg-mono-coal-900/75 px-space-3 py-space-2 text-white">
          {heading ? (
            <Text as="p" scale={300} weight="semibold">
              {heading}
            </Text>
          ) : null}
          {subText ? (
            <Text as="p" scale={100} className="text-mono-grey-200">
              {subText}
            </Text>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
