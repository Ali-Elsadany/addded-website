import React from 'react';

interface AdddedLogoProps {
  /** 'color' matches Slide 1 (red/blue on light surfaces); 'white' matches Slide 4 (monochrome white on dark surfaces) */
  variant?: 'color' | 'white';
  /** Height size preset ('responsive' scales smoothly from mobile to desktop header) */
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AdddedLogoProps['size']>, string> = {
  sm: 'h-8 sm:h-9',
  md: 'h-10 sm:h-11',
  lg: 'h-12 sm:h-14',
  responsive: 'h-8 sm:h-9 lg:h-11',
};

/**
 * Vector recreation of ADDDED's official brand logo from the company presentation PDF (Slide 1 & Slide 4).
 * Kept LTR regardless of document direction to preserve official brand lockup integrity.
 */
export const AdddedLogo: React.FC<AdddedLogoProps> = ({
  variant = 'color',
  size = 'md',
  className = '',
}) => {
  const isWhite = variant === 'white';
  const redColor = isWhite ? '#FFFFFF' : '#DC0A0A';
  const blueColor = isWhite ? '#FFFFFF' : '#0D1B8E';
  const clipId = React.useId();

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center select-none shrink-0 ${className}`}
      aria-label="ADDDED — We Add Value"
    >
      <svg
        viewBox="0 0 286 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${SIZE_CLASSES[size]} w-auto`}
        role="img"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="33" cy="36" r="29" />
          </clipPath>
        </defs>

        {/* Official Banded Sphere Emblem (Slide 1) */}
        <g clipPath={`url(#${clipId})`}>
          {/* Top red arc */}
          <path
            d="M16 4 C29 3, 44 7, 57 14 L56 19 C43 12, 28 9, 13 11 Z"
            fill={redColor}
          />
          {/* Upper royal blue curve */}
          <path
            d="M7 15 C24 12, 43 17, 61 27 L61 34 C43 24, 23 19, 4 23 Z"
            fill={blueColor}
          />
          {/* Mid crimson red swoosh */}
          <path
            d="M2 27 C21 24, 42 30, 63 40 L63 46 C42 36, 20 31, 2 35 Z"
            fill={redColor}
          />
          {/* Lower royal blue swoosh */}
          <path
            d="M3 40 C21 37, 41 43, 61 52 L58 58 C39 49, 20 44, 5 48 Z"
            fill={blueColor}
          />
          {/* Lower crimson accent arc */}
          <path
            d="M9 52 C24 50, 39 54, 53 61 L48 65 C35 59, 22 56, 11 58 Z"
            fill={redColor}
          />
          {/* Base royal blue crescent */}
          <path
            d="M16 61 C26 60, 36 62, 45 66 L21 67 Z"
            fill={blueColor}
          />
        </g>

        {/* Bold Geometric Extended Wordmark "ADDDED" */}
        <text
          x="65"
          y="46"
          fill={redColor}
          fontFamily="Orbitron, 'Plus Jakarta Sans', sans-serif"
          fontWeight="700"
          fontSize="36"
          letterSpacing="1.5"
        >
          ADDDED
        </text>

        {/* Tagline "we add value" tucked cleanly on the right */}
        <text
          x="280"
          y="61"
          textAnchor="end"
          fill={blueColor}
          fontFamily="Orbitron, 'Plus Jakarta Sans', sans-serif"
          fontWeight="600"
          fontSize="11.5"
          letterSpacing="1.4"
        >
          we add value
        </text>
      </svg>
    </span>
  );
};
