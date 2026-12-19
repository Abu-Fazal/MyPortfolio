import React, { useState } from "react";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

const BANNER_TONES = Object.freeze({
  info: "bg-sushi-blue-500 text-white",
  error: "bg-sushi-red-500 text-white"
});

/**
 * Sushi Image Frame Molecule (Mid-Level Component) supporting Info, Error, Cover, and No Media states.
 */
export function SushiImageFrame({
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
  const bannerClass = BANNER_TONES[frameType];

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-sushi-grey-200 bg-sushi-grey-100 shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 ${aspectClass} ${className}`.trim()}
    >
      {showNoMedia ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-sushi-small p-sushi-base text-sushi-grey-400 dark:text-sushi-grey-300">
          <SushiIcon name="imageOff" size={24} />
          <SushiText scale={200} weight="medium">
            No Media Available
          </SushiText>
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

      {bannerText && bannerClass ? (
        <div className={`absolute inset-x-0 bottom-0 px-sushi-base py-sushi-mini ${bannerClass}`}>
          <SushiText scale={100} weight="medium">
            {bannerText}
          </SushiText>
        </div>
      ) : null}

      {frameType === "cover" && (heading || subText) ? (
        <div className="absolute inset-x-0 bottom-0 bg-sushi-coal-900/75 px-sushi-base py-sushi-small text-white">
          {heading ? (
            <SushiText as="p" scale={300} weight="semibold">
              {heading}
            </SushiText>
          ) : null}
          {subText ? (
            <SushiText as="p" scale={100} className="text-sushi-grey-200">
              {subText}
            </SushiText>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
