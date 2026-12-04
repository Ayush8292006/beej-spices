import React from 'react';

export function SeedIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3C8.5 7 6.5 11.2 6.5 14.5C6.5 18 9 20.5 12 20.5C15 20.5 17.5 18 17.5 14.5C17.5 11.2 15.5 7 12 3Z" />
      <path d="M12 7.5V16.5" />
    </svg>
  );
}

export function SproutIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 20V10" />
      <path d="M12 13C8.2 13 5.5 10.5 5.5 7C9 7 11.5 9.2 12 13Z" />
      <path d="M12 10.5C12.5 6.8 15 4.5 18.5 4.5C18.5 8 15.8 10.5 12 10.5Z" />
      <path d="M7 20H17" />
    </svg>
  );
}

export function LeafIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M19 5C12.5 5 6.5 8.5 5.5 16.5C13.5 17.5 18.5 12 19 5Z" />
      <path d="M5 19L14 10" />
    </svg>
  );
}

export function GrainIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21V5" />
      <path d="M12 8C9.5 7.5 8 5.5 8 3.5C10.5 4 12 6 12 8Z" />
      <path d="M12 8C14.5 7.5 16 5.5 16 3.5C13.5 4 12 6 12 8Z" />
      <path d="M12 13C9.2 12.5 7.5 10.5 7.5 8.2C10.2 8.8 12 10.8 12 13Z" />
      <path d="M12 13C14.8 12.5 16.5 10.5 16.5 8.2C13.8 8.8 12 10.8 12 13Z" />
      <path d="M12 18C9.2 17.5 7.5 15.5 7.5 13.2C10.2 13.8 12 15.8 12 18Z" />
      <path d="M12 18C14.8 17.5 16.5 15.5 16.5 13.2C13.8 13.8 12 15.8 12 18Z" />
    </svg>
  );
}

export function HandsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 15.5L4.5 13C3.8 12.3 3.8 11.2 4.5 10.5C5.2 9.8 6.3 9.8 7 10.5L10.5 14" />
      <path d="M17 15.5L19.5 13C20.2 12.3 20.2 11.2 19.5 10.5C18.8 9.8 17.7 9.8 17 10.5L13.5 14" />
      <path d="M7 15.5C8.5 17 10 18.5 12 18.5C14 18.5 15.5 17 17 15.5" />
      <path d="M12 11V6" />
      <path d="M12 8C10 8 9 6.5 9 5C10.8 5 11.8 6.2 12 8Z" />
      <path d="M12 8C14 8 15 6.5 15 5C13.2 5 12.2 6.2 12 8Z" />
    </svg>
  );
}

export function BotanicalIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'seed':
      return <SeedIcon className={className} />;
    case 'leaf':
      return <LeafIcon className={className} />;
    case 'grain':
      return <GrainIcon className={className} />;
    case 'hands':
      return <HandsIcon className={className} />;
    default:
      return <SproutIcon className={className} />;
  }
}

export function OrganicDivider({ topColor = '#FAF7EF', bottomColor = '#203D2B', flip = false }) {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className={`block w-full h-6 sm:h-9 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,26 C320,48 640,4 1020,24 C1220,34 1360,20 1440,14 L1440,44 L0,44 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
