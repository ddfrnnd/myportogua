"use client";

import React, { useId } from "react";

interface IconProps {
  className?: string;
}

/** Authentic macOS Sonoma / Sequoia glossy 3D Finder icon */
export function FinderProjectsIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const leftGrad = `finder-l-${uid}`;
  const rightGrad = `finder-r-${uid}`;
  const glossGrad = `finder-g-${uid}`;
  const clipId = `finder-c-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={leftGrad} x1="0" y1="0" x2="10" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60B8FF" />
          <stop offset="50%" stopColor="#268BFF" />
          <stop offset="100%" stopColor="#1463E3" />
        </linearGradient>
        <linearGradient id={rightGrad} x1="32" y1="0" x2="62" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#EDF4FC" />
          <stop offset="100%" stopColor="#D6E6FA" />
        </linearGradient>
        <linearGradient id={glossGrad} x1="0" y1="0" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill={`url(#${leftGrad})`} />
        {/* Soft nose-ridge cast shadow */}
        <path
          d="M37 0H64V64H32.5C31 51 32.5 39.5 37.5 33.5H30.5C31.5 21 33.8 10 37 0Z"
          fill="#0F3D8A"
          fillOpacity="0.16"
        />
        {/* Right porcelain half */}
        <path
          d="M35.5 0H64V64H31C29.8 50.8 31.2 39 36.2 33H29C29.8 20.5 32.2 10 35.5 0Z"
          fill={`url(#${rightGrad})`}
        />
        {/* Gloss sheen */}
        <rect width="64" height="28" fill={`url(#${glossGrad})`} />
        {/* Eyes */}
        <rect x="16.8" y="18.5" width="4.4" height="10" rx="2.2" fill="#0F172A" />
        <rect x="43" y="18.5" width="4.4" height="10" rx="2.2" fill="#0F172A" />
        {/* Friendly macOS smile */}
        <path
          d="M16.5 41.5C22.2 48.2 41.8 48.2 47.5 41.5"
          stroke="#0F172A"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </g>
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.38" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic macOS Sequoia / iOS glossy Profile (Contacts-style) squircle icon */
export function AboutProfileIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const baseId = `about-base-${uid}`;
  const badgeId = `about-badge-${uid}`;
  const glossId = `about-gloss-${uid}`;
  const clipId = `about-clip-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={baseId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#ECEFF5" />
        </linearGradient>
        <linearGradient id={badgeId} x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5AC8FA" />
          <stop offset="52%" stopColor="#007AFF" />
          <stop offset="100%" stopColor="#5856D6" />
        </linearGradient>
        <linearGradient id={glossId} x1="0" y1="0" x2="0" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="22" />
        </clipPath>
      </defs>
      {/* Pure porcelain macOS squircle */}
      <rect width="64" height="64" rx="15" fill={`url(#${baseId})`} />
      {/* Iconic Apple Contacts colored side index strip accent */}
      <rect x="57" y="13" width="4" height="9" rx="2" fill="#34C759" opacity="0.9" />
      <rect x="57" y="24" width="4" height="9" rx="2" fill="#FF9500" opacity="0.9" />
      <rect x="57" y="35" width="4" height="9" rx="2" fill="#007AFF" opacity="0.9" />
      <rect x="57" y="46" width="4" height="7" rx="2" fill="#FF3B30" opacity="0.85" />
      {/* Glossy Apple Blue-Indigo Profile Medallion */}
      <g clipPath={`url(#${clipId})`}>
        <circle cx="32" cy="32" r="22" fill={`url(#${badgeId})`} />
        <ellipse cx="32" cy="18" rx="19" ry="12" fill={`url(#${glossId})`} />
        {/* Clean SF-style person silhouette */}
        <circle cx="32" cy="25.5" r="7.2" fill="white" fillOpacity="0.96" />
        <path
          d="M17.5 49.5C19.5 41.2 25.1 37 32 37C38.9 37 44.5 41.2 46.5 49.5"
          fill="white"
          fillOpacity="0.96"
        />
      </g>
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="black" strokeOpacity="0.08" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic macOS Framer Dock Icon (matching Grasio Justin's dock) */
export function FramerAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const bgId = `framer-bg-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26282E" />
          <stop offset="100%" stopColor="#090A0D" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
      <path d="M19 14H45V26.5H32L19 14Z" fill="#FFFFFF" />
      <path d="M19 26.5H32L45 39H19V26.5Z" fill="#E2E8F0" />
      <path d="M19 39H32V51.5L19 39Z" fill="#94A3B8" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic macOS Figma Dock Icon */
export function FigmaAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const bgId = `figma-bg-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C2C32" />
          <stop offset="100%" stopColor="#141418" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
      <g transform="translate(20 12)">
        <path d="M6 13.333C2.686 13.333 0 10.647 0 7.333C0 4.02 2.686 1.333 6 1.333H12V13.333H6Z" fill="#F24E1E" />
        <path d="M12 1.333H18C21.314 1.333 24 4.02 24 7.333C24 10.647 21.314 13.333 18 13.333H12V1.333Z" fill="#FF7262" />
        <path d="M12 19.333C12 16.02 14.686 13.333 18 13.333C21.314 13.333 24 16.02 24 19.333C24 22.647 21.314 25.333 18 25.333C14.686 25.333 12 22.647 12 19.333Z" fill="#1ABCFE" />
        <path d="M0 19.333C0 16.02 2.686 13.333 6 13.333H12V25.333H6C2.686 25.333 0 22.647 0 19.333Z" fill="#A259FF" />
        <path d="M0 31.333C0 28.02 2.686 25.333 6 25.333H12V31.333C12 34.647 9.314 37.333 6 37.333C2.686 37.333 0 34.647 0 31.333Z" fill="#0ACF83" />
      </g>
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.18" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic macOS Terminal icon with beveled aluminum-graphite rim */
export function TerminalAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const bezelId = `term-bezel-${uid}`;
  const screenId = `term-screen-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bezelId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4D8DF" />
          <stop offset="50%" stopColor="#8A919E" />
          <stop offset="100%" stopColor="#525866" />
        </linearGradient>
        <linearGradient id={screenId} x1="0" y1="4" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262932" />
          <stop offset="100%" stopColor="#121318" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bezelId})`} />
      <rect x="3.5" y="3.5" width="57" height="57" rx="12" fill={`url(#${screenId})`} />
      <path
        d="M15.5 22L25.5 29.5L15.5 37"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 37.5H42.5"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic Apple Photos iOS/macOS overlapping translucent 8-petal flower icon */
export function PhotosGalleryIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const baseId = `photos-base-${uid}`;
  const petals = [
    { angle: 0, color: "#FF9500" },
    { angle: 45, color: "#FFCC00" },
    { angle: 90, color: "#68D348" },
    { angle: 135, color: "#2CC9B0" },
    { angle: 180, color: "#0A84FF" },
    { angle: 225, color: "#7D5FFF" },
    { angle: 270, color: "#DA489C" },
    { angle: 315, color: "#FF3B30" },
  ];

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={baseId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F4F8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${baseId})`} />
      <g transform="translate(32 32)" style={{ mixBlendMode: "multiply" }}>
        {petals.map((p) => (
          <rect
            key={p.angle}
            x="-5.8"
            y="-23.5"
            width="11.6"
            height="20.5"
            rx="5.8"
            fill={p.color}
            fillOpacity="0.82"
            transform={`rotate(${p.angle})`}
          />
        ))}
      </g>
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="black" strokeOpacity="0.08" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic Apple Notes macOS/iOS icon */
export function NotesResumeIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const headId = `notes-head-${uid}`;
  const clipId = `notes-clip-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={headId} x1="0" y1="0" x2="0" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFDC52" />
          <stop offset="100%" stopColor="#F5B800" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill="#FFFFFF" />
        <rect width="64" height="19" fill={`url(#${headId})`} />
        <rect y="19" width="64" height="2.2" fill="#000000" fillOpacity="0.06" />
        <line x1="0" y1="21.5" x2="64" y2="21.5" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2.5 2.5" />
        <line x1="6" y1="33" x2="58" y2="33" stroke="#E5E7EB" strokeWidth="1.5" />
        <line x1="6" y1="44" x2="58" y2="44" stroke="#E5E7EB" strokeWidth="1.5" />
        <line x1="6" y1="55" x2="58" y2="55" stroke="#E5E7EB" strokeWidth="1.5" />
      </g>
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="black" strokeOpacity="0.1" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic Apple Music iOS/macOS icon */
export function MusicAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const gradId = `music-grad-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5E6C" />
          <stop offset="55%" stopColor="#FA2D48" />
          <stop offset="100%" stopColor="#D81236" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${gradId})`} />
      <path
        d="M25.5 44.5V21.5L46.5 16.5V39.5"
        stroke="white"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25.5 27.5L46.5 22.5" stroke="white" strokeWidth="4.6" />
      <ellipse cx="20.5" cy="45" rx="5.8" ry="4.5" fill="white" />
      <ellipse cx="41.5" cy="40" rx="5.8" ry="4.5" fill="white" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic Apple Mail macOS/iOS icon */
export function MailAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const bgId = `mail-bg-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4CC3FF" />
          <stop offset="55%" stopColor="#1B8EFF" />
          <stop offset="100%" stopColor="#0A5EE5" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
      <rect x="10.5" y="17.5" width="43" height="29" rx="4.5" fill="white" />
      {/* Subtle envelope bottom fold */}
      <path
        d="M12.5 44.5L25.5 32M51.5 44.5L38.5 32"
        stroke="#BFDBFE"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Upper envelope flap */}
      <path
        d="M12 19.5L32 35L52 19.5"
        stroke="#1D82F5"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.34" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic iOS Instagram Dock icon (matching Grasio Justin's dock) */
export function InstagramAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const rad1 = `ig-r1-${uid}`;
  const rad2 = `ig-r2-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={rad1} cx="28%" cy="105%" r="122%">
          <stop offset="0%" stopColor="#FFD600" />
          <stop offset="30%" stopColor="#FF7A00" />
          <stop offset="58%" stopColor="#FF0069" />
          <stop offset="100%" stopColor="#D300C5" />
        </radialGradient>
        <radialGradient id={rad2} cx="10%" cy="6%" r="72%">
          <stop offset="0%" stopColor="#5200FF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#5200FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${rad1})`} />
      <rect width="64" height="64" rx="15" fill={`url(#${rad2})`} />
      <rect x="14.5" y="14.5" width="35" height="35" rx="10" stroke="white" strokeWidth="3.8" />
      <circle cx="32" cy="32" r="8.4" stroke="white" strokeWidth="3.8" />
      <circle cx="42.2" cy="21.8" r="2.5" fill="white" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
    </svg>
  );
}

/** Authentic macOS Sequoia Wire-Mesh Trash / Bin of Ideas icon */
export function TrashBinIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const bodyId = `bin-body-${uid}`;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bodyId} x1="16" y1="16" x2="48" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.94" />
          <stop offset="55%" stopColor="#CBD5E1" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Crumpled papers inside */}
      <path d="M21 19L27 10L34 15L41 11L46 19H18L21 19Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx="31" cy="18" r="5" fill="#E2E8F0" />
      {/* Metallic rim */}
      <ellipse cx="32" cy="18.5" rx="17" ry="4.2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" />
      {/* Translucent basket */}
      <path
        d="M15.5 19L20 53.5C20.5 56.2 25.5 58 32 58C38.5 58 43.5 56.2 44 53.5L48.5 19"
        fill={`url(#${bodyId})`}
        stroke="#64748B"
        strokeWidth="1.4"
      />
      {/* Vertical mesh lines */}
      <line x1="23" y1="22.5" x2="25" y2="55.5" stroke="#64748B" strokeOpacity="0.4" strokeWidth="1.2" />
      <line x1="32" y1="23" x2="32" y2="57" stroke="#64748B" strokeOpacity="0.4" strokeWidth="1.2" />
      <line x1="41" y1="22.5" x2="39" y2="55.5" stroke="#64748B" strokeOpacity="0.4" strokeWidth="1.2" />
      {/* Subtle horizontal weave */}
      <path d="M17.5 31C23 33 41 33 46.5 31" stroke="#64748B" strokeOpacity="0.32" strokeWidth="1.1" />
      <path d="M19 43C24 45 40 45 45 43" stroke="#64748B" strokeOpacity="0.32" strokeWidth="1.1" />
    </svg>
  );
}
