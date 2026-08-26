import React, { useState } from 'react';

// Country mapping for standard ISO currency codes
const CURRENCY_TO_COUNTRY = {
  LKR: { code: 'lk', name: 'Sri Lanka' },
  USD: { code: 'us', name: 'United States' },
  EUR: { code: 'eu', name: 'European Union' },
  GBP: { code: 'gb', name: 'United Kingdom' },
  AUD: { code: 'au', name: 'Australia' },
  CAD: { code: 'ca', name: 'Canada' },
  INR: { code: 'in', name: 'India' },
  SGD: { code: 'sg', name: 'Singapore' },
  AED: { code: 'ae', name: 'United Arab Emirates' },
  JPY: { code: 'jp', name: 'Japan' },
};

/**
 * Authentic High-Definition Country Flag Icon
 * Renders real high-res PNG/SVG flag imagery via FlagCDN with seamless fallback
 */
export const FlagIcon = ({ currency = 'LKR', className = 'w-5 h-3.5' }) => {
  const [hasError, setHasError] = useState(false);
  const curUpper = (currency || 'LKR').toUpperCase();
  const meta = CURRENCY_TO_COUNTRY[curUpper] || { code: curUpper.toLowerCase().slice(0, 2), name: curUpper };

  if (!hasError) {
    return (
      <img
        src={`https://flagcdn.com/w80/${meta.code}.png`}
        srcSet={`https://flagcdn.com/w160/${meta.code}.png 2x`}
        alt={`${meta.name} Flag`}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`${className} object-cover rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/15 dark:border-white/20 inline-block align-middle flex-shrink-0`}
      />
    );
  }

  // Graceful fallback if offline
  switch (curUpper) {
    case 'LKR':
      return (
        <svg
          viewBox="0 0 600 300"
          className={`${className} rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.2)] border border-black/20 flex-shrink-0 inline-block align-middle`}
          aria-label="Sri Lanka National Flag"
        >
          <rect width="600" height="300" fill="#FFBE29" />
          <rect x="10" y="10" width="580" height="280" fill="#000000" />
          <rect x="14" y="14" width="60" height="272" fill="#00534E" />
          <rect x="78" y="14" width="60" height="272" fill="#EB7400" />
          <rect x="142" y="14" width="444" height="272" fill="#8D153A" />
          <g fill="#FFBE29">
            <path d="M156 28 C168 28 180 38 178 54 C162 54 156 42 156 28 Z" />
            <path d="M572 28 C572 42 566 54 550 54 C548 38 560 28 572 28 Z" />
            <path d="M156 272 C156 258 162 246 178 246 C180 262 168 272 156 272 Z" />
            <path d="M572 272 C560 272 548 262 550 246 C566 246 572 258 572 272 Z" />
            <circle cx="330" cy="150" r="40" fill="#FFBE29" />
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
          <circle cx="300" cy="200" r="50" fill="#FFCC00" />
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
          {curUpper}
        </div>
      );
  }
};

