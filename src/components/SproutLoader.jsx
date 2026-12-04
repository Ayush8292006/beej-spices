import React from 'react';
import { BrandLogo } from './BrandLogo';
import { SproutIcon } from './BotanicalIcons';

export function SproutLoader({ label = 'Growing from good seed…' }) {
  return (
    <div
      className="min-h-[55vh] flex flex-col items-center justify-center gap-4 px-4 py-16 bg-ivory text-forest"
      role="status"
      aria-live="polite"
    >
      <BrandLogo size="md" />
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-soil">
        <SproutIcon className="w-5 h-5 text-forest animate-sprout" />
        <span>{label}</span>
      </div>
    </div>
  );
}
