import React, { useState } from 'react';

/**
 * Official High-Definition Country Flags with High-Res Image CDN & Instant Vector Fallback
 * Supports Sri Lanka (LKR), USA (USD), European Union (EUR), United Kingdom (GBP)
 */
export const FlagIcon = ({ currency = 'LKR', className = 'w-5 h-3.5' }) => {
  const [imageError, setImageError] = useState(false);
  const code = (currency || 'LKR').toUpperCase();

  const flagData = {
    LKR: {
      code: 'lk',
      name: 'Sri Lanka',
      cdnUrl: 'https://flagcdn.com/w80/lk.png',
      svgUrl: 'https://flagcdn.com/lk.svg',
    },
    USD: {
      code: 'us',
      name: 'United States',
      cdnUrl: 'https://flagcdn.com/w80/us.png',
      svgUrl: 'https://flagcdn.com/us.svg',
    },
    EUR: {
      code: 'eu',
      name: 'European Union',
      cdnUrl: 'https://flagcdn.com/w80/eu.png',
      svgUrl: 'https://flagcdn.com/eu.svg',
    },
    GBP: {
      code: 'gb',
      name: 'United Kingdom',
      cdnUrl: 'https://flagcdn.com/w80/gb.png',
      svgUrl: 'https://flagcdn.com/gb.svg',
    },
  };

  const item = flagData[code] || flagData.LKR;

  if (!imageError) {
    return (
      <img
        src={item.cdnUrl}
        srcSet={`${item.cdnUrl} 1x, https://flagcdn.com/w160/${item.code}.png 2x`}
        alt={`${item.name} Flag`}
        loading="lazy"
        onError={() => setImageError(true)}
        className={`${className} object-cover rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.18)] border border-black/15 flex-shrink-0 inline-block`}
      />
    );
  }

  // Accurate Vector SVG Fallback
  switch (code) {
    case 'LKR':
      return (
        <svg
          viewBox="0 0 600 300"
          className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.18)] border border-black/15 flex-shrink-0 inline-block`}
          aria-label="Sri Lanka Flag"
        >
          <rect width="600" height="300" fill="#F7B928" />
          <rect x="10" y="10" width="580" height="280" fill="#000000" />
          <rect x="14" y="14" width="60" height="272" fill="#005A36" />
          <rect x="78" y="14" width="60" height="272" fill="#EB7B12" />
          <rect x="142" y="14" width="444" height="272" fill="#8D153A" />
          <g fill="#F7B928">
            <path d="M156 28 C168 28 178 38 176 52 C162 52 156 42 156 28 Z" />
            <path d="M572 28 C572 42 566 52 552 52 C550 38 560 28 572 28 Z" />
            <path d="M156 272 C156 258 162 248 176 248 C178 262 168 272 156 272 Z" />
            <path d="M572 272 C560 272 550 262 552 248 C566 248 572 258 572 272 Z" />
            <g transform="translate(330, 150) scale(0.95)">
              <ellipse cx="-15" cy="-20" rx="26" ry="24" />
              <path d="M-35 0 C-45 25 -25 45 -10 45 C15 48 35 32 32 10 C32 -15 10 -35 -15 -25 Z" />
              <circle cx="-38" cy="-28" r="16" />
              <path d="M-28 32 L-28 65 L-16 65 L-16 38 Z" />
              <path d="M22 30 L22 65 L34 65 L34 36 Z" />
              <rect x="-44" y="-72" width="6" height="78" rx="2.5" />
              <rect x="-56" y="-6" width="30" height="6" rx="2" />
            </g>
          </g>
        </svg>
      );

    case 'USD':
      return (
        <svg viewBox="0 0 741 390" className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.18)] border border-black/15 flex-shrink-0 inline-block`}>
          <rect width="741" height="390" fill="#B22234" />
          <path stroke="#FFFFFF" strokeWidth="30" d="M0 45h741M0 105h741M0 165h741M0 225h741M0 285h741M0 345h741" />
          <rect width="296.4" height="210" fill="#3C3B6E" />
        </svg>
      );

    case 'EUR':
      return (
        <svg viewBox="0 0 600 400" className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.18)] border border-black/15 flex-shrink-0 inline-block`}>
          <rect width="600" height="400" fill="#003399" />
          <circle cx="300" cy="200" r="80" fill="none" stroke="#FFCC00" strokeWidth="12" strokeDasharray="1 38" />
        </svg>
      );

    case 'GBP':
      return (
        <svg viewBox="0 0 600 300" className={`${className} rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.18)] border border-black/15 flex-shrink-0 inline-block`}>
          <rect width="600" height="300" fill="#012169" />
          <path d="M0 0 L600 300 M600 0 L0 300" stroke="#FFFFFF" strokeWidth="60" />
          <path d="M300 0 V300 M0 150 H600" stroke="#FFFFFF" strokeWidth="100" />
          <path d="M300 0 V300 M0 150 H600" stroke="#C8102E" strokeWidth="60" />
        </svg>
      );

    default:
      return <span className={`${className} font-bold text-[9px]`}>{code}</span>;
  }
};
