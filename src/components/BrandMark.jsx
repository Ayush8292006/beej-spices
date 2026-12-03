import React from 'react';

export function SeedSproutIcon({ className = 'w-6 h-6', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 29V15"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 19.5C12.5 18.5 9 13.8 10 8.5C14.8 8.8 18.2 12.6 18 19.5Z"
        stroke={color}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M18 17C23.2 16 26.5 11.6 25.6 6.5C21 6.8 17.8 10.4 18 17Z"
        stroke={color}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <ellipse cx="18" cy="30.5" rx="3.2" ry="2.1" fill={color} />
    </svg>
  );
}

/**
 * Easy-to-replace BEEJ SPICES wordmark + seed/sprout SVG mark.
 * Swap this component with an <img> of the final brand logo when ready.
 */
export function BrandWordmark({ variant = 'dark', size = 'md', className = '' }) {
  const palette = {
    dark: {
      top: 'text-soil',
      bottom: 'text-chilli',
      icon: '#B3261E',
      sproutBg: 'bg-turmeric/20',
    },
    light: {
      top: 'text-cream',
      bottom: 'text-turmeric',
      icon: '#E9A21B',
      sproutBg: 'bg-cream/10',
    },
    chilli: {
      top: 'text-cream',
      bottom: 'text-turmeric',
      icon: '#E9A21B',
      sproutBg: 'bg-soil/20',
    },
  }[variant];

  const sizing = {
    sm: {
      top: 'text-xl leading-none tracking-tight',
      bottom: 'text-[9px] tracking-[0.28em]',
      icon: 'w-5 h-5',
      box: 'w-8 h-8',
    },
    md: {
      top: 'text-2xl leading-none tracking-tight',
      bottom: 'text-[10px] tracking-[0.3em]',
      icon: 'w-6 h-6',
      box: 'w-9 h-9',
    },
    lg: {
      top: 'text-3xl sm:text-4xl leading-none tracking-tight',
      bottom: 'text-[11px] tracking-[0.34em]',
      icon: 'w-7 h-7',
      box: 'w-11 h-11',
    },
  }[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-full ${palette.sproutBg} ${sizing.box} shrink-0`}
      >
        <SeedSproutIcon className={sizing.icon} color={palette.icon} />
      </span>
      <span className="flex flex-col">
        <span className={`font-serif font-bold ${palette.top} ${sizing.top}`}>
          BEEJ
        </span>
        <span className={`font-sans font-bold uppercase mt-0.5 ${palette.bottom} ${sizing.bottom}`}>
          SPICES
        </span>
      </span>
    </span>
  );
}
