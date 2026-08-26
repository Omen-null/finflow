import React from 'react';

/**
 * High-Definition Clean Vector Country Flag Icons
 * Pixel-accurate SVG rendering with smooth rounded borders (NO EMOJIS)
 */
export const FlagIcon = ({ currency = 'USD', className = 'w-5 h-3.5' }) => {
  const code = (currency || 'USD').toUpperCase();

  switch (code) {
    case 'LKR':
      return (
        <svg
          viewBox="0 0 600 300"
          className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] border border-black/10 inline-block flex-shrink-0`}
          aria-label="Sri Lanka Flag"
        >
          {/* Outer Gold Border */}
          <rect width="600" height="300" fill="#FFBE29" />
          
          {/* Inner Background Area */}
          <rect x="12" y="12" width="576" height="276" fill="#000000" />
          
          {/* Green Stripe */}
          <rect x="16" y="16" width="64" height="268" fill="#00534E" />
          
          {/* Orange/Saffron Stripe */}
          <rect x="84" y="16" width="64" height="268" fill="#EB7400" />
          
          {/* Maroon/Crimson Field */}
          <rect x="152" y="16" width="432" height="268" fill="#8D153A" />
          
          {/* 4 Sacred Bo Leaves (Pipul tree leaves) */}
          <g fill="#FFBE29">
            {/* Top-Left */}
            <path d="M168 32 C178 32 188 40 186 54 C174 54 168 44 168 32 Z" />
            {/* Top-Right */}
            <path d="M568 32 C568 44 562 54 550 54 C548 40 558 32 568 32 Z" />
            {/* Bottom-Left */}
            <path d="M168 268 C168 256 174 246 186 246 C188 260 178 268 168 268 Z" />
            {/* Bottom-Right */}
            <path d="M568 268 C558 268 548 260 550 246 C562 246 568 256 568 268 Z" />
            
            {/* Golden Sword Lion of Sri Lanka */}
            <g transform="translate(320, 150) scale(0.9)">
              {/* Lion Body & Mane */}
              <circle cx="-10" cy="-20" r="22" />
              <path d="M-30 0 Q-40 20 -20 40 Q10 45 30 30 Q40 10 30 -10 Q10 -30 -10 -20 Z" />
              <path d="M-35 -10 Q-50 -25 -30 -35 Q-15 -35 -10 -25 Z" />
              {/* Head & Face */}
              <circle cx="-35" cy="-25" r="14" />
              <circle cx="-42" cy="-27" r="3.5" fill="#8D153A" />
              <path d="M-45 -22 Q-38 -18 -32 -22" stroke="#8D153A" strokeWidth="2" fill="none" />
              {/* Forelegs */}
              <path d="M-25 30 L-25 60 L-15 60 L-15 35 Z" />
              <path d="M0 30 L0 60 L10 60 L10 35 Z" />
              {/* Hindlegs */}
              <path d="M20 30 L20 60 L30 60 L30 35 Z" />
              {/* Tail with Tuft */}
              <path d="M30 10 Q50 0 50 -20 Q48 -35 38 -30 Q42 -15 30 -5 Z" />
              <circle cx="38" cy="-30" r="7" />
              {/* Right Foreleg holding the Sword */}
              <path d="M-35 -5 Q-45 10 -35 20 Q-25 15 -30 0 Z" />
              {/* The Royal Sword (Kastane) */}
              <rect x="-42" y="-60" width="5" height="65" rx="2" />
              <rect x="-52" y="-2" width="25" height="5" rx="2" />
              <circle cx="-39.5" cy="8" r="4" />
            </g>
          </g>
        </svg>
      );

    case 'USD':
      return (
        <svg
          viewBox="0 0 741 390"
          className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] border border-black/10 inline-block flex-shrink-0`}
          aria-label="United States Flag"
        >
          {/* 13 Stripes */}
          <rect width="741" height="390" fill="#B22234" />
          <path stroke="#FFFFFF" strokeWidth="30" d="M0 45h741M0 105h741M0 165h741M0 225h741M0 285h741M0 345h741" />
          
          {/* Blue Canton */}
          <rect width="296.4" height="210" fill="#3C3B6E" />
          
          {/* 50 Stars Matrix */}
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
          className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] border border-black/10 inline-block flex-shrink-0`}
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
          className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] border border-black/10 inline-block flex-shrink-0`}
          aria-label="United Kingdom Flag"
        >
          {/* Blue Background */}
          <rect width="600" height="300" fill="#012169" />
          {/* White St Andrew's Saltire */}
          <path d="M0 0 L600 300 M600 0 L0 300" stroke="#FFFFFF" strokeWidth="60" />
          {/* Red St Patrick's Saltire */}
          <path d="M0 0 L300 150 M600 300 L300 150 M600 0 L300 150 M0 300 L300 150" stroke="#C8102E" strokeWidth="20" />
          {/* White St George's Cross */}
          <path d="M300 0 V300 M0 150 H600" stroke="#FFFFFF" strokeWidth="100" />
          {/* Red St George's Cross */}
          <path d="M300 0 V300 M0 150 H600" stroke="#C8102E" strokeWidth="60" />
        </svg>
      );

    default:
      return (
        <div className={`${className} rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[9px] font-extrabold text-slate-600 dark:text-slate-300`}>
          {code}
        </div>
      );
  }
};
