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

/** Official GitHub circular brand mark (from public/svgs/github_light.svg) */
export function GitHubAppIcon({ className = "w-full h-full" }: IconProps) {
  return (
    <svg viewBox="0 0 1024 1024" fill="none" className={className} aria-hidden="true">
      {/* Solid white inner disc so Octocat stays crisp on Light & Dark surfaces */}
      <circle cx="512" cy="512" r="496" fill="#FFFFFF" />
      <path
        fill="#1B1F23"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M512 0C229.12 0 0 229.12 0 512c0 226.56 146.56 417.92 350.08 485.76 25.6 4.48 35.2-10.88 35.2-24.32 0-12.16-.64-52.48-.64-95.36-128.64 23.68-161.92-31.36-172.16-60.16-5.76-14.72-30.72-60.16-52.48-72.32-17.92-9.6-43.52-33.28-.64-33.92 40.32-.64 69.12 37.12 78.72 52.48 46.08 77.44 119.68 55.68 149.12 42.24 4.48-33.28 17.92-55.68 32.64-68.48-113.92-12.8-232.96-56.96-232.96-252.8 0-55.68 19.84-101.76 52.48-137.6-5.12-12.8-23.04-65.28 5.12-135.68 0 0 42.88-13.44 140.8 52.48 40.96-11.52 84.48-17.28 128-17.28s87.04 5.76 128 17.28c97.92-66.56 140.8-52.48 140.8-52.48 28.16 70.4 10.24 122.88 5.12 135.68 32.64 35.84 52.48 81.28 52.48 137.6 0 196.48-119.68 240-233.6 252.8 18.56 16 34.56 46.72 34.56 94.72 0 68.48-.64 123.52-.64 140.8 0 13.44 9.6 29.44 35.2 24.32C877.44 929.92 1024 737.92 1024 512 1024 229.12 794.88 0 512 0"
      />
    </svg>
  );
}

/** Official Spotify circular brand mark (from public/svgs/spotify.svg) */
export function SpotifyAppIcon({ className = "w-full h-full" }: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="none" className={className} aria-hidden="true">
      {/* Solid charcoal backing behind the 3 wave cutouts so waves always stay crisp black */}
      <circle cx="128" cy="128" r="118" fill="#121212" />
      <path
        fill="#1ED760"
        d="M128 0C57.308 0 0 57.309 0 128c0 70.696 57.309 128 128 128 70.697 0 128-57.304 128-128C256 57.314 198.697.007 127.998.007l.001-.006Zm58.699 184.614c-2.293 3.76-7.215 4.952-10.975 2.644-30.053-18.357-67.885-22.515-112.44-12.335a7.981 7.981 0 0 1-9.552-6.007 7.968 7.968 0 0 1 6-9.553c48.76-11.14 90.583-6.344 124.323 14.276 3.76 2.308 4.952 7.215 2.644 10.975Zm15.667-34.853c-2.89 4.695-9.034 6.178-13.726 3.289-34.406-21.148-86.853-27.273-127.548-14.92-5.278 1.594-10.852-1.38-12.454-6.649-1.59-5.278 1.386-10.842 6.655-12.446 46.485-14.106 104.275-7.273 143.787 17.007 4.692 2.89 6.175 9.034 3.286 13.72v-.001Zm1.345-36.293C162.457 88.964 94.394 86.71 55.007 98.666c-6.325 1.918-13.014-1.653-14.93-7.978-1.917-6.328 1.65-13.012 7.98-14.935C93.27 62.027 168.434 64.68 215.929 92.876c5.702 3.376 7.566 10.724 4.188 16.405-3.362 5.69-10.73 7.565-16.4 4.187h-.006Z"
      />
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

/** Official Play Store / Mobile Instagram app icon (authentic super-ellipse gradient & camera glyph) */
export function InstagramAppIcon({ className = "w-full h-full" }: IconProps) {
  const uid = useId();
  const gradE = `ig-e-${uid}`;
  const gradF = `ig-f-${uid}`;
  const gradG = `ig-g-${uid}`;
  const gradH = `ig-h-${uid}`;
  const squirclePath =
    "M204.15 18.143c-55.23 0-71.383.057-74.523.317-11.334.943-18.387 2.728-26.07 6.554-5.922 2.942-10.592 6.351-15.201 11.13-8.394 8.716-13.481 19.439-15.323 32.184-.895 6.188-1.156 7.45-1.209 39.056-.02 10.536 0 24.4 0 42.999 0 55.2.062 71.341.326 74.476.916 11.032 2.645 17.973 6.308 25.565 7 14.533 20.37 25.443 36.12 29.514 5.453 1.404 11.476 2.178 19.208 2.544 3.277.142 36.669.244 70.081.244 33.413 0 66.826-.04 70.02-.203 8.954-.422 14.153-1.12 19.901-2.606 15.852-4.09 28.977-14.838 36.12-29.575 3.591-7.409 5.412-14.614 6.236-25.07.18-2.28.255-38.626.255-74.924 0-36.304-.082-72.583-.26-74.863-.835-10.625-2.656-17.77-6.364-25.32-3.042-6.182-6.42-10.799-11.324-15.519-8.752-8.361-19.455-13.45-32.21-15.29-6.18-.894-7.41-1.158-39.033-1.213z";

  return (
    <svg
      viewBox="0 0 264.583 264.583"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={gradE}
          cx="199.788"
          cy="628.438"
          r="52.352"
          fx="199.788"
          fy="628.438"
          gradientTransform="matrix(-3.10797 .87652 -.6315 -2.23914 1345.65 1374.198)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ff005f" />
          <stop offset="1" stopColor="#fc01d8" />
        </radialGradient>
        <radialGradient
          id={gradF}
          cx="158.429"
          cy="578.088"
          r="52.352"
          fx="158.429"
          fy="578.088"
          gradientTransform="matrix(0 -4.03418 4.28018 0 -2332.227 942.236)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fc0" />
          <stop offset=".124" stopColor="#fc0" />
          <stop offset=".567" stopColor="#fe4a05" />
          <stop offset=".694" stopColor="#ff0f3f" />
          <stop offset="1" stopColor="#fe0657" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={gradG}
          cx="172.615"
          cy="600.692"
          r="65"
          fx="172.615"
          fy="600.692"
          gradientTransform="matrix(.67441 -1.16203 1.51283 .87801 -814.366 -47.835)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fc0" />
          <stop offset="1" stopColor="#fc0" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={gradH}
          cx="144.012"
          cy="51.337"
          r="67.081"
          fx="144.012"
          fy="51.337"
          gradientTransform="matrix(-2.3989 .67549 -.23008 -.81732 464.996 -26.404)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#780cff" />
          <stop offset="1" stopColor="#820bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(-71.816 -18.143)">
        <path fill={`url(#${gradE})`} d={squirclePath} />
        <path fill={`url(#${gradF})`} d={squirclePath} />
        <path fill={`url(#${gradG})`} d={squirclePath} />
        <path fill={`url(#${gradH})`} d={squirclePath} />
      </g>
      <path
        fill="#fff"
        d="M132.345 33.973c-26.716 0-30.07.117-40.563.594-10.472.48-17.62 2.136-23.876 4.567-6.47 2.51-11.958 5.87-17.426 11.335-5.472 5.464-8.834 10.948-11.354 17.412-2.44 6.252-4.1 13.397-4.57 23.858-.47 10.486-.593 13.838-.593 40.535 0 26.697.119 30.037.594 40.522.482 10.465 2.14 17.609 4.57 23.859 2.515 6.465 5.876 11.95 11.346 17.414 5.466 5.468 10.955 8.834 17.42 11.345 6.26 2.431 13.41 4.088 23.881 4.567 10.493.477 13.844.594 40.559.594 26.719 0 30.061-.117 40.555-.594 10.472-.48 17.63-2.136 23.888-4.567 6.468-2.51 11.948-5.877 17.414-11.345 5.472-5.464 8.834-10.949 11.354-17.412 2.419-6.252 4.079-13.398 4.57-23.858.472-10.486.595-13.828.595-40.525s-.123-30.047-.594-40.533c-.492-10.465-2.152-17.608-4.57-23.858-2.521-6.466-5.883-11.95-11.355-17.414-5.472-5.468-10.944-8.827-17.42-11.335-6.271-2.431-13.424-4.088-23.897-4.567-10.493-.477-13.834-.594-40.558-.594zm-8.825 17.715c2.62-.004 5.542 0 8.825 0 26.266 0 29.38.094 39.752.565 9.591.438 14.797 2.04 18.264 3.385 4.591 1.782 7.864 3.912 11.305 7.352 3.443 3.44 5.575 6.717 7.362 11.305 1.346 3.46 2.951 8.663 3.388 18.247.47 10.363.573 13.475.573 39.71 0 26.233-.102 29.346-.573 39.709-.44 9.584-2.042 14.786-3.388 18.247-1.783 4.587-3.919 7.854-7.362 11.292-3.443 3.441-6.712 5.57-11.305 7.352-3.463 1.352-8.673 2.95-18.264 3.388-10.37.47-13.486.573-39.752.573-26.268 0-29.38-.102-39.751-.573-9.592-.443-14.797-2.044-18.267-3.39-4.59-1.781-7.87-3.911-11.313-7.352-3.443-3.44-5.574-6.709-7.362-11.298-1.346-3.461-2.95-8.663-3.387-18.247-.472-10.363-.566-13.476-.566-39.726s.094-29.347.566-39.71c.438-9.584 2.04-14.786 3.387-18.25 1.783-4.588 3.919-7.865 7.362-11.305 3.443-3.441 6.722-5.57 11.313-7.357 3.468-1.351 8.675-2.949 18.267-3.389 9.075-.41 12.592-.532 30.926-.553zm61.337 16.322c-6.518 0-11.805 5.277-11.805 11.792 0 6.512 5.287 11.796 11.805 11.796 6.517 0 11.804-5.284 11.804-11.796 0-6.513-5.287-11.796-11.805-11.796zm-52.512 13.782c-27.9 0-50.519 22.603-50.519 50.482 0 27.879 22.62 50.471 50.52 50.471s50.51-22.592 50.51-50.471c0-27.879-22.613-50.482-50.513-50.482zm0 17.715c18.11 0 32.792 14.67 32.792 32.767 0 18.096-14.683 32.767-32.792 32.767-18.11 0-32.791-14.671-32.791-32.767 0-18.098 14.68-32.767 32.791-32.767z"
      />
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
