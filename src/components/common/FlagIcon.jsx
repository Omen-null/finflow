import React from 'react';

/**
 * Clean SVG Country Flag Icons for Supported Currencies
 * NO EMOJIS - 100% Vector SVG Rendering
 */
export const FlagIcon = ({ currency = 'USD', className = 'w-4 h-3' }) => {
  switch (currency.toUpperCase()) {
    case 'USD':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`${className} rounded-[2px] shadow-sm inline-block flex-shrink-0`}
          aria-label="United States Flag"
        >
          <g fillRule="evenodd">
            <path fill="#bd3d44" d="M0 0h640v480H0z" />
            <path stroke="#fff" strokeWidth="37" d="M0 55.5h640M0 129.5h640M0 203.5h640M0 277.5h640M0 351.5h640M0 425.5h640" />
            <path fill="#192f5d" d="M0 0h260v259H0z" />
            {/* Stars grid pattern */}
            <g fill="#fff">
              <circle cx="30" cy="28" r="7" />
              <circle cx="80" cy="28" r="7" />
              <circle cx="130" cy="28" r="7" />
              <circle cx="180" cy="28" r="7" />
              <circle cx="230" cy="28" r="7" />
              <circle cx="55" cy="65" r="7" />
              <circle cx="105" cy="65" r="7" />
              <circle cx="155" cy="65" r="7" />
              <circle cx="205" cy="65" r="7" />
              <circle cx="30" cy="102" r="7" />
              <circle cx="80" cy="102" r="7" />
              <circle cx="130" cy="102" r="7" />
              <circle cx="180" cy="102" r="7" />
              <circle cx="230" cy="102" r="7" />
              <circle cx="55" cy="139" r="7" />
              <circle cx="105" cy="139" r="7" />
              <circle cx="155" cy="139" r="7" />
              <circle cx="205" cy="139" r="7" />
              <circle cx="30" cy="176" r="7" />
              <circle cx="80" cy="176" r="7" />
              <circle cx="130" cy="176" r="7" />
              <circle cx="180" cy="176" r="7" />
              <circle cx="230" cy="176" r="7" />
              <circle cx="55" cy="213" r="7" />
              <circle cx="105" cy="213" r="7" />
              <circle cx="155" cy="213" r="7" />
              <circle cx="205" cy="213" r="7" />
            </g>
          </g>
        </svg>
      );

    case 'EUR':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`${className} rounded-[2px] shadow-sm inline-block flex-shrink-0`}
          aria-label="European Union Flag"
        >
          <path fill="#003399" d="M0 0h640v480H0z" />
          <g fill="#ffcc00" transform="translate(320 240)">
            <g id="eur-star">
              <polygon points="0,-120 14,-80 56,-80 22,-56 36,-14 0,-38 -36,-14 -22,-56 -56,-80 -14,-80" transform="scale(0.35)" />
            </g>
            <use href="#eur-star" transform="rotate(30)" />
            <use href="#eur-star" transform="rotate(60)" />
            <use href="#eur-star" transform="rotate(90)" />
            <use href="#eur-star" transform="rotate(120)" />
            <use href="#eur-star" transform="rotate(150)" />
            <use href="#eur-star" transform="rotate(180)" />
            <use href="#eur-star" transform="rotate(210)" />
            <use href="#eur-star" transform="rotate(240)" />
            <use href="#eur-star" transform="rotate(270)" />
            <use href="#eur-star" transform="rotate(300)" />
            <use href="#eur-star" transform="rotate(330)" />
          </g>
        </svg>
      );

    case 'GBP':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`${className} rounded-[2px] shadow-sm inline-block flex-shrink-0`}
          aria-label="United Kingdom Flag"
        >
          <path fill="#012169" d="M0 0h640v480H0z" />
          <path stroke="#fff" strokeWidth="60" d="M0 0l640 480M640 0L0 480" />
          <path stroke="#c8102e" strokeWidth="35" d="M0 0l640 480M640 0L0 480" />
          <path stroke="#fff" strokeWidth="100" d="M320 0v480M0 240h640" />
          <path stroke="#c8102e" strokeWidth="60" d="M320 0v480M0 240h640" />
        </svg>
      );

    case 'LKR':
      return (
        <svg
          viewBox="0 0 640 320"
          className={`${className} rounded-[2px] shadow-sm inline-block flex-shrink-0`}
          aria-label="Sri Lanka Flag"
        >
          {/* Gold border */}
          <rect width="640" height="320" fill="#FFBE29" />
          {/* Inner background */}
          <rect x="18" y="18" width="604" height="284" fill="#000" />
          {/* Green vertical stripe */}
          <rect x="24" y="24" width="70" height="272" fill="#005A36" />
          {/* Orange/Saffron vertical stripe */}
          <rect x="100" y="24" width="70" height="272" fill="#EB7B12" />
          {/* Maroon field for Lion */}
          <rect x="176" y="24" width="446" height="272" fill="#8D153A" />
          {/* Bo leaves in 4 corners of the maroon field */}
          <g fill="#FFBE29">
            <path d="M196 44 c12 0 20 8 20 20 c-12 0 -20 -8 -20 -20z" />
            <path d="M602 44 c-12 0 -20 8 -20 20 c12 0 20 -8 20 -20z" />
            <path d="M196 276 c12 0 20 -8 20 -20 c-12 0 -20 8 -20 20z" />
            <path d="M602 276 c-12 0 -20 -8 -20 -20 c12 0 20 8 20 20z" />
            {/* Stylized Golden Sword Lion */}
            <path d="M400 110 h60 l20 -30 l15 20 l-15 10 h-30 l20 40 l-15 30 l30 20 l-20 20 l-40 -15 l-20 20 h-40 l15 -35 l-30 -15 l10 -35 l35 -10z" />
            <rect x="425" y="80" width="8" height="75" rx="3" />
            <circle cx="429" cy="74" r="6" />
            <circle cx="370" cy="130" r="14" />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path d="M12 6v12M6 12h12" strokeWidth="2" />
        </svg>
      );
  }
};
