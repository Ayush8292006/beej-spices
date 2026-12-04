import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { SproutIcon } from './BotanicalIcons';
import { siteConfig } from '../config/site.config';

const SESSION_KEY = 'beej_welcome_seen_v1';

export function WelcomeSplash() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(dismiss, reduced ? 400 : 1600);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Beej Spices"
      className="fixed inset-0 z-[100] bg-ivory texture-paper flex flex-col items-center justify-center px-6 text-center"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-5 right-5 tap-target px-4 py-2 rounded-full border border-forest/20 text-xs font-bold uppercase tracking-wider text-forest hover:bg-ivory-warm transition-colors"
      >
        Skip
      </button>

      <div className="relative z-10 flex flex-col items-center gap-4 max-w-md">
        <BrandLogo size="lg" />
        <div className="flex items-center gap-2 text-forest">
          <SproutIcon className="w-6 h-6 animate-sprout" />
          <span className="font-serif italic text-lg sm:text-xl text-soil">
            {siteConfig.brand.tagline}
          </span>
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-ink-muted font-semibold">
          From Indian farms to kitchens worldwide
        </p>
      </div>
    </div>
  );
}
