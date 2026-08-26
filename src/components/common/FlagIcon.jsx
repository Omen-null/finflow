import React from 'react';

/**
 * Authentic High-Precision Vector Country Flag Icons
 * Direct Embedded SVG for instant, pixel-perfect rendering across all viewports
 * No external network lag, no broken images, 100% sharp rendering.
 */
export const FlagIcon = ({ currency = 'LKR', className = 'w-5 h-3.5' }) => {
  const code = (currency || 'LKR').toUpperCase();

  switch (code) {
    case 'LKR':
      return (
        <svg
          viewBox="0 0 600 300"
          className={`${className} rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/20 flex-shrink-0 inline-block align-middle`}
          aria-label="Sri Lanka National Flag"
        >
          {/* Outer Gold/Yellow Border */}
          <rect width="600" height="300" fill="#FFBE29" />

          {/* Inner Black Border Frame */}
          <rect x="10" y="10" width="580" height="280" fill="#000000" />

          {/* Teal / Green Vertical Stripe */}
          <rect x="14" y="14" width="60" height="272" fill="#00534E" />

          {/* Saffron / Orange Vertical Stripe */}
          <rect x="78" y="14" width="60" height="272" fill="#EB7400" />

          {/* Maroon / Crimson Main Field */}
          <rect x="142" y="14" width="444" height="272" fill="#8D153A" />

          {/* 4 Sacred Bo Leaves (Pipul Tree Leaves) in 4 Corners */}
          <g fill="#FFBE29">
            {/* Top-Left Bo Leaf */}
            <path d="M156 28 C168 28 180 38 178 54 C162 54 156 42 156 28 Z" />
            <circle cx="166" cy="42" r="3" fill="#8D153A" />

            {/* Top-Right Bo Leaf */}
            <path d="M572 28 C572 42 566 54 550 54 C548 38 560 28 572 28 Z" />
            <circle cx="562" cy="42" r="3" fill="#8D153A" />

            {/* Bottom-Left Bo Leaf */}
            <path d="M156 272 C156 258 162 246 178 246 C180 262 168 272 156 272 Z" />
            <circle cx="166" cy="258" r="3" fill="#8D153A" />

            {/* Bottom-Right Bo Leaf */}
            <path d="M572 272 C560 272 548 262 550 246 C566 246 572 258 572 272 Z" />
            <circle cx="562" cy="258" r="3" fill="#8D153A" />

            {/* The Golden Sword Lion of Sri Lanka */}
            <g transform="translate(330, 150) scale(0.96)">
              {/* Lion Mane & Back */}
              <ellipse cx="-15" cy="-20" rx="26" ry="24" />
              <path d="M-35 0 C-45 25 -25 45 -10 45 C15 48 35 32 32 10 C32 -15 10 -35 -15 -25 Z" />
              <path d="M-40 -12 C-55 -28 -32 -40 -12 -38 C-10 -25 -25 -20 -40 -12 Z" />

              {/* Lion Head & Snout */}
              <circle cx="-38" cy="-28" r="16" />
              <path d="M-52 -28 C-52 -38 -36 -42 -26 -35 C-26 -22 -40 -18 -52 -28 Z" />
              <circle cx="-45" cy="-30" r="3.5" fill="#8D153A" />
              <path d="M-50 -24 Q-42 -20 -35 -24" stroke="#8D153A" strokeWidth="2.5" fill="none" />

              {/* Forelegs */}
              <path d="M-28 32 L-28 65 L-16 65 L-16 38 Z" />
              <path d="M-2 32 L-2 65 L10 65 L10 38 Z" />

              {/* Hindlegs */}
              <path d="M22 30 L22 65 L34 65 L34 36 Z" />

              {/* Tail Curling Up with Bo-leaf tuft */}
              <path d="M30 15 C55 5 55 -25 40 -35 C38 -20 48 -10 32 -5 Z" />
              <circle cx="40" cy="-36" r="8" />

              {/* Right Forepaw raising the Sword */}
              <path d="M-38 -8 C-48 10 -35 24 -24 16 C-28 2 -32 -2 -38 -8 Z" />

              {/* Royal Sword (Kastane) */}
              <rect x="-44" y="-74" width="6.5" height="80" rx="3" />
              <rect x="-56" y="-6" width="30" height="6.5" rx="2.5" />
              <circle cx="-41" cy="6" r="4.5" />
            </g>
          </g>
        </svg>
      );

    case 'USD':
      return (
        <svg
          viewBox="0 0 741 390"
          className={`${className} rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/20 flex-shrink-0 inline-block align-middle`}
          aria-label="United States Flag"
        >
          <rect width="741" height="390" fill="#B22234" />
          <path stroke="#FFFFFF" strokeWidth="30" d="M0 45h741M0 105h741M0 165h741M0 225h741M0 285h741M0 345h741" />
          <rect width="296.4" height="210" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            {[24, 73, 122, 171, 220, 269].map((x) =>
              [21, 63, 105, 147, 189].map((y) => (
                <circle key={`s1-${x}-${y}`} cx={x} cy={y} r="6" />
              ))
            )}
            {[48.5, 97.5, 146.5, 195.5, 244.5].map((x) =>
              [42, 84, 126, 168].map((y) => (
                <circle key={`s2-${x}-${y}`} cx={x} cy={y} r="6" />
              ))
            )}
          </g>
        </svg>
      );

    case 'EUR':
      return (
        <svg
          viewBox="0 0 600 400"
          className={`${className} rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/20 flex-shrink-0 inline-block align-middle`}
          aria-label="European Union Flag"
        >
          <rect width="600" height="400" fill="#003399" />
          <g fill="#FFCC00" transform="translate(300, 200)">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <g key={`star-${deg}`} transform={`rotate(${deg}) translate(0, -110)`}>
                <polygon points="0,-12 3.7,-3.7 12.6,-3.7 5.4,1.5 8.1,9.7 0,4.5 -8.1,9.7 -5.4,1.5 -12.6,-3.7 -3.7,-3.7" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'GBP':
      return (
        <svg
          viewBox="0 0 600 300"
          className={`${className} rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/20 flex-shrink-0 inline-block align-middle`}
          aria-label="United Kingdom Flag"
        >
          <rect width="600" height="300" fill="#012169" />
          <path d="M0 0 L600 300 M600 0 L0 300" stroke="#FFFFFF" strokeWidth="60" />
          <path d="M0 0 L300 150 M600 300 L300 150 M600 0 L300 150 M0 300 L300 150" stroke="#C8102E" strokeWidth="20" />
          <path d="M300 0 V300 M0 150 H600" stroke="#FFFFFF" strokeWidth="100" />
          <path d="M300 0 V300 M0 150 H600" stroke="#C8102E" strokeWidth="60" />
        </svg>
      );

    default:
      return (
        <div className={`${className} rounded bg-[#EDE8E1] dark:bg-white/10 flex items-center justify-center text-[9px] font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]`}>
          {code}
        </div>
      );
  }
};
