"use client";

import { RaindropShader } from "@/components/ui/raindrop-shader";

const partners = [
  "Northbank Homes",
  "HARBOURSIDE COUNCIL",
  "Greenline Build",
  "aquasure",
  "Terra & Timber",
];
const stats = [
  ["1,284 L", "Collected per home each month"],
  ["72%", "Average tank level"],
  ["$312", "Saved per home this year"],
];

export default function Rainfold({
  morning = false
}) {
  const scene = morning ? "morning" : "garden";
  const links = morning
    ? ["Systems", "How it works", "Pricing", "For builders", "Stories"]
    : ["How it works", "Systems", "Savings calculator", "Stories", "Support"];
  const primary =
    "inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1a47b873] bg-linear-to-b from-[#4f86f7] to-[#2d6cf4] font-medium shadow-[inset_0_1px_0_#ffffff59,0_1px_2px_#0003]";

  return (
    <RaindropShader
      className="@container w-full text-white"
      src={`https://assets.aceternity.com/components/${scene}.webp`}
      poster={`https://assets.aceternity.com/components/${scene}-still.webp`}
      density={morning ? 0.6 : 0.7}
      dropSize={morning ? 1.8 : 1.6}
      frostBlur={morning ? 26 : 22}
      frostHaze={morning ? 0.2 : 0.12}
      refraction={1}
      highlight={0.6}
      tintColor={{ r: 0.02, g: 0.03, b: 0.06 }}
      tintAmount={morning ? 0.22 : 0.28}>
      <div
        className={`flex min-h-[max(540px,62.5cqw)] flex-col text-[clamp(12px,1.04cqw,15px)] leading-normal ${
          morning
            ? "bg-linear-to-b from-[#0a121a8c] via-[#0a121a59] to-[#0a121abf] px-[4%]"
            : "bg-linear-to-r from-[#050d0ac7] via-[#050d0a40] via-60% to-[#050d0a0d] px-[5%]"
        }`}>
        <div className="flex items-center justify-between py-[2em] font-medium">
          <span
            className="flex items-center gap-2 text-[1.47em] font-semibold tracking-tight">
            <RainfoldLogo />
            Rainfold
          </span>
          <div
            className={`hidden items-center text-white/85 @min-[850px]:flex ${morning ? "gap-[2em] rounded-full border border-white/20 bg-white/10 px-[1.8em] py-[0.65em] backdrop-blur-md" : "gap-[2.6em]"}`}>
            {links.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </div>
          <div className="flex items-center gap-[1.6em]">
            {!morning && <span className="hidden @lg:inline">Sign in</span>}
            <span className={`${primary} px-[1em] py-[0.35em] text-[0.94em]`}>
              {morning ? <Droplet /> : <Calendar />}
              {morning ? "Get a quote" : "Book a survey"}
            </span>
          </div>
        </div>
        <div
          className={`flex flex-1 flex-col justify-center py-8 ${morning ? "items-center text-center" : "items-start"}`}>
          <div
            className={`leading-[1.02] font-semibold tracking-[-0.04em] ${morning ? "text-[clamp(30px,5.56cqw,80px)]" : "text-[clamp(34px,6.11cqw,88px)]"}`}>
            {morning ? (
              <>
                Catch the rain.
                <br />
                Keep the savings.
              </>
            ) : (
              <>
                Every storm is
                <br />a reservoir.
              </>
            )}
          </div>
          <div
            className={`my-[1.45em] text-[clamp(14px,1.32cqw,19px)] leading-[1.55] text-white/80 ${morning ? "max-w-[36em]" : "max-w-[40em]"}`}>
            {morning
              ? "A smart rainwater system for your home. We survey your roof, install a filtered tank in a day, and our app tells you exactly how much water and money every shower of rain saves."
              : "Rainfold captures the rain that falls on your roof, filters it through three stages and stores it in a slim tank, ready for your garden, laundry and toilets. Designed, installed and monitored by one team."}
          </div>
          <div
            className={`flex flex-wrap gap-[0.8em] ${morning ? "justify-center" : ""}`}>
            <span className={`${primary} h-[2.67em] px-[1.15em]`}>
              {morning ? <Calendar /> : <Droplet />}
              {morning ? "Book a free roof survey" : "Get a free roof survey"}
            </span>
            <span
              className="inline-flex h-[2.67em] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-[1.15em] font-medium backdrop-blur-md">
              {morning ? <Calculator /> : <Play />}
              {morning ? "Estimate my savings" : "See how it works"}
            </span>
          </div>
          {!morning && (
            <div className="mt-[2em] text-[0.94em] text-white/65">
              No upfront cost on our 24-month plan &nbsp;&middot;&nbsp; Survey
              in 48 hours
            </div>
          )}
          <div className="mt-[1.85em] flex flex-wrap items-center gap-[0.9em] text-left">
            <div className="flex -space-x-[0.85em]">
              {[1, 2, 3, 4, 5].map((i) => (
                <img
                  key={i}
                  src={`https://assets.aceternity.com/avatars/${i}.webp`}
                  alt=""
                  className="size-[2.5em] rounded-full border-2 border-white/70 object-cover"
                  style={{ zIndex: 6 - i }} />
              ))}
            </div>
            <div className="text-[0.94em] font-medium text-white/75">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <Stars />
                4.9
              </div>
              Loved by 12,400 households
            </div>
          </div>
          {morning && (
            <div className="mt-[3.2em] flex gap-[5cqw]">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <div className="text-[clamp(18px,2.22cqw,32px)] font-semibold tracking-tight">
                    {value}
                  </div>
                  <div className="text-[0.94em] text-white/70">{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        {!morning && (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-[2.2em] text-white/70">
            <span>Trusted by</span>
            {partners.map((label, i) => (
              <span
                key={label}
                className={`flex items-center gap-2 font-semibold ${i === 1 ? "text-[0.87em] tracking-wider" : "text-[1.13em]"}`}>
                {partnerMarks[i]}
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </RaindropShader>
  );
}

function RainfoldLogo() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1.27em]"
      viewBox="0 0 28 28"
      fill="none">
      <path
        d="M14 3C14 3 6 12.2 6 17.5C6 21.9 9.6 25 14 25C18.4 25 22 21.9 22 17.5C22 12.2 14 3 14 3Z"
        fill="#2D6CF4" />
      <path
        d="M10 18.5C10.4 20.6 12 22 14 22.2"
        strokeWidth="1.8"
        strokeLinecap="round"
        stroke="white" />
    </svg>
  );
}

function Calendar() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1.2em]"
      viewBox="0 0 16 16"
      fill="none">
      <path
        d="M5 1.5V4M11 1.5V4M1.5 6.75H14.5M3.5 2.75H12.5C13.6 2.75 14.5 3.65 14.5 4.75V12.5C14.5 13.6 13.6 14.5 12.5 14.5H3.5C2.4 14.5 1.5 13.6 1.5 12.5V4.75C1.5 3.65 2.4 2.75 3.5 2.75Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white" />
    </svg>
  );
}

function Droplet() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1.2em]"
      viewBox="0 0 16 16"
      fill="none">
      <path
        d="M8 1.75C8 1.75 3.5 6.75 3.5 9.75C3.5 12.25 5.5 14.25 8 14.25C10.5 14.25 12.5 12.25 12.5 9.75C12.5 6.75 8 1.75 8 1.75Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white" />
    </svg>
  );
}

function Calculator() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1.2em]"
      viewBox="0 0 16 16"
      fill="none">
      <path
        d="M5.5 4.75H10.5M5.5 8.25H5.55M8 8.25H8.05M10.5 8.25H10.55M5.5 11.25H5.55M8 11.25H8.05M10.5 11.25H10.55M4.5 1.5H11.5C12.6 1.5 13.5 2.4 13.5 3.5V12.5C13.5 13.6 12.6 14.5 11.5 14.5H4.5C3.4 14.5 2.5 13.6 2.5 12.5V3.5C2.5 2.4 3.4 1.5 4.5 1.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white" />
    </svg>
  );
}

function Play() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1.2em]"
      viewBox="0 0 16 16"
      fill="none">
      <path
        d="M8 1.5C11.6 1.5 14.5 4.4 14.5 8C14.5 11.6 11.6 14.5 8 14.5C4.4 14.5 1.5 11.6 1.5 8C1.5 4.4 4.4 1.5 8 1.5ZM6.75 5.75L10.25 8L6.75 10.25V5.75Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white" />
    </svg>
  );
}

function Stars() {
  return (
    <svg aria-hidden="true" className="w-[5.57em]" viewBox="0 0 78 14" fill="none">
      {[0, 16, 32, 48, 64].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          d="M6.07668 2.21993C6.41827 1.39864 7.58173 1.39864 7.92332 2.21993L8.61696 3.88764C8.76097 4.23387 9.08658 4.47044 9.46037 4.50041L11.2608 4.64475C12.1474 4.71583 12.507 5.82234 11.8314 6.40101L10.4597 7.57605C10.1749 7.82 10.0505 8.20278 10.1375 8.56753L10.5566 10.3244C10.763 11.1897 9.82177 11.8735 9.06267 11.4099L7.52125 10.4684C7.20124 10.2729 6.79876 10.2729 6.47875 10.4684L4.93733 11.4099C4.17823 11.8735 3.23698 11.1897 3.44336 10.3244L3.86245 8.56753C3.94946 8.20278 3.82509 7.82 3.5403 7.57605L2.16856 6.40101C1.49302 5.82234 1.85255 4.71583 2.7392 4.64475L4.53963 4.50041C4.91342 4.47044 5.23903 4.23387 5.38304 3.88764L6.07668 2.21993Z"
          fill="#F7C86A" />
      ))}
    </svg>
  );
}

const partnerMarks = [
  <svg
    key={4}
    aria-hidden="true"
    className="size-[1.3em]"
    viewBox="0 0 22 22"
    fill="none">
    <path
      d="M2.5 11L11 3.5L19.5 11M5.5 8.5V18.5H16.5V8.5M9.5 18.5V13.5H12.5V18.5"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white" />
  </svg>,
  <svg
    key={3}
    aria-hidden="true"
    className="size-[1.3em]"
    viewBox="0 0 22 22"
    fill="none">
    <path
      d="M7 12.5C8.5 11 9.5 11 11 12.5C12.5 14 13.5 14 15 12.5M11 2L18.5 4.75V10.5C18.5 15 15.25 18.5 11 20C6.75 18.5 3.5 15 3.5 10.5V4.75L11 2Z"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white" />
  </svg>,
  <svg
    key={2}
    aria-hidden="true"
    className="size-[1.3em]"
    viewBox="0 0 22 22"
    fill="none">
    <path
      d="M3 18L10 4M9 18L16 4M15 18L19 10"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white" />
  </svg>,
  <svg
    key={1}
    aria-hidden="true"
    className="size-[1.3em]"
    viewBox="0 0 22 22"
    fill="none">
    <path
      d="M11 2C16 2 20 6 20 11C20 16 16 20 11 20C6 20 2 16 2 11C2 6 6 2 11 2ZM11 6.5C11 6.5 7.75 10.25 7.75 12.5C7.75 14.3 9.2 15.75 11 15.75C12.8 15.75 14.25 14.3 14.25 12.5C14.25 10.25 11 6.5 11 6.5Z"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white" />
  </svg>,
  <svg
    key={0}
    aria-hidden="true"
    className="size-[1.3em]"
    viewBox="0 0 22 22"
    fill="none">
    <path
      d="M11 9V19.5M7.5 19.5H14.5M11 2.5L18 14H4L11 2.5Z"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white" />
  </svg>,
];
