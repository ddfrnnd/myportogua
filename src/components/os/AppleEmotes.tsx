"use client";

import React, { useId } from "react";

interface EmoteProps {
  className?: string;
}

/** Glossy 3D Apple iOS-style Waving Hand emote (consistent across Windows & macOS) */
export function AppleWaveEmote({ className = "w-8 h-8" }: EmoteProps) {
  const uid = useId();
  const skinMain = `wave-skin-${uid}`;
  const skinShadow = `wave-shade-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={skinMain} cx="42%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFE1B6" />
          <stop offset="65%" stopColor="#F5BA7F" />
          <stop offset="100%" stopColor="#D99152" />
        </radialGradient>
        <linearGradient id={skinShadow} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C87E40" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#A65D24" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* iOS wave motion arcs */}
      <path d="M12 22C10 17 11.5 11.5 16 9" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <path d="M7.5 26C5.5 21.5 6.8 16 10.5 13" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <path d="M51 39C53.5 34.5 54 29 51.5 24" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />

      {/* Sculpted glossy hand */}
      <g transform="rotate(-12 32 34)">
        {/* Pinky */}
        <rect x="40.5" y="19" width="6.2" height="19" rx="3.1" fill={`url(#${skinMain})`} stroke="#C77F44" strokeWidth="0.7" />
        {/* Ring */}
        <rect x="34.2" y="13.5" width="6.6" height="24" rx="3.3" fill={`url(#${skinMain})`} stroke="#C77F44" strokeWidth="0.7" />
        {/* Middle */}
        <rect x="27.5" y="11" width="6.8" height="26.5" rx="3.4" fill={`url(#${skinMain})`} stroke="#C77F44" strokeWidth="0.7" />
        {/* Index */}
        <rect x="20.8" y="15" width="6.6" height="23" rx="3.3" fill={`url(#${skinMain})`} stroke="#C77F44" strokeWidth="0.7" />
        {/* Palm */}
        <path
          d="M19.5 31.5C19.5 29 22 27.5 25 27.5H42.5C45 27.5 46.8 29.5 46.8 32.5V41.5C46.8 49 41.2 54.5 33.2 54.5C24.8 54.5 19.5 48.8 19.5 41.2V31.5Z"
          fill={`url(#${skinMain})`}
        />
        {/* Thumb */}
        <path
          d="M21 36.5L13.5 31C11.4 29.4 11 26.5 12.6 24.6C14.1 22.8 16.9 22.6 18.8 24.2L25.8 30.2C27.4 31.6 27.8 34.4 26 36.2C24.4 37.8 22.5 37.7 21 36.5Z"
          fill={`url(#${skinMain})`}
          stroke="#C77F44"
          strokeWidth="0.7"
        />
        {/* Soft palm crease highlight */}
        <path d="M26 37C30.5 35.5 36.5 36.8 40 40.5" stroke={`url(#${skinShadow})`} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Glossy 3D Apple iOS-style Rocket emote */
export function AppleRocketEmote({ className = "w-4 h-4 inline-block align-text-bottom" }: EmoteProps) {
  const uid = useId();
  const bodyGrad = `rocket-body-${uid}`;
  const flameGrad = `rocket-flame-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bodyGrad} x1="16" y1="12" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={flameGrad} x1="22" y1="42" x2="10" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      {/* Flame */}
      <path d="M20 42C14 44 10 50 9 56C15 55 21 51 23 45L20 42Z" fill={`url(#${flameGrad})`} />
      {/* Fins */}
      <path d="M26 24L13 28L19 36L27 33L26 24Z" fill="#EF4444" />
      <path d="M40 38L36 51L28 45L31 37L40 38Z" fill="#DC2626" />
      {/* Main fuselage */}
      <path
        d="M54 10C41 11 30 18 22 29L35 42C46 34 53 23 54 10Z"
        fill={`url(#${bodyGrad})`}
      />
      {/* Red nose cone */}
      <path d="M54 10C48.5 10.5 43.5 12 39.5 14.5L49.5 24.5C52 20.5 53.5 15.5 54 10Z" fill="#EF4444" />
      {/* Blue iOS window porthole */}
      <circle cx="38" cy="26" r="5.2" fill="#0EA5E9" stroke="#CBD5E1" strokeWidth="2.2" />
      <circle cx="36.5" cy="24.5" r="1.5" fill="white" fillOpacity="0.85" />
    </svg>
  );
}

/** Glossy iOS-style Cat Face emote for "You like cats?" pill */
export function AppleCatEmote({ className = "w-4 h-4" }: EmoteProps) {
  const uid = useId();
  const furGrad = `cat-fur-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={furGrad} x1="32" y1="10" x2="32" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="65%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Ears */}
      <path d="M12 30L14 10L29 20L12 30Z" fill={`url(#${furGrad})`} />
      <path d="M52 30L50 10L35 20L52 30Z" fill={`url(#${furGrad})`} />
      <path d="M15.5 25L16.5 14.5L25 20.5L15.5 25Z" fill="#FDA4AF" />
      <path d="M48.5 25L47.5 14.5L39 20.5L48.5 25Z" fill="#FDA4AF" />
      {/* Face */}
      <ellipse cx="32" cy="36" rx="22" ry="19" fill={`url(#${furGrad})`} />
      {/* Forehead stripes */}
      <rect x="30.2" y="17.5" width="3.6" height="7" rx="1.8" fill="#D97706" />
      <rect x="24" y="19" width="3" height="5.5" rx="1.5" fill="#D97706" />
      <rect x="37" y="19" width="3" height="5.5" rx="1.5" fill="#D97706" />
      {/* Eyes */}
      <ellipse cx="23.5" cy="35.5" rx="3" ry="3.8" fill="#1E293B" />
      <ellipse cx="40.5" cy="35.5" rx="3" ry="3.8" fill="#1E293B" />
      <circle cx="22.5" cy="34" r="1.1" fill="white" />
      <circle cx="39.5" cy="34" r="1.1" fill="white" />
      {/* Nose & Smile */}
      <path d="M29.5 41.5H34.5L32 44.5L29.5 41.5Z" fill="#FB7185" />
      <path d="M26 46C28 48.5 30.8 48 32 45.5C33.2 48 36 48.5 38 46" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Glossy iOS-style Sparkles emote */
export function AppleSparkleEmote({ className = "w-4 h-4 inline-block" }: EmoteProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M36 6L41 23L58 28L41 33L36 50L31 33L14 28L31 23L36 6Z" fill="#FBBF24" />
      <path d="M36 12L39.5 24.5L52 28L39.5 31.5L36 44L32.5 31.5L20 28L32.5 24.5L36 12Z" fill="#FEF08A" />
      <path d="M16 40L18.5 48.5L27 51L18.5 53.5L16 62L13.5 53.5L5 51L13.5 48.5L16 40Z" fill="#F59E0B" />
    </svg>
  );
}
