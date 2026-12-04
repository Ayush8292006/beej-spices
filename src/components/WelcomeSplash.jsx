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
  const [exiting, setExiting] = useState(false);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setExiting(true);
    // Wait for exit animation to finish before unmounting
    setTimeout(() => setVisible(false), 700);
  };

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(dismiss, reduced ? 600 : 2600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Beej Spices"
      className={`fixed inset-0 z-[100] bg-ivory texture-paper flex flex-col items-center justify-center px-6 text-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.7,0,0.3,1)] ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-forest/10 blur-3xl animate-splash-orb-1" />
        <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-gold/20 blur-3xl animate-splash-orb-2" />
        <div className="absolute top-1/3 right-10 w-48 h-48 rounded-full bg-forest-light/15 blur-2xl animate-splash-orb-3" />
      </div>

      {/* Floating spice particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <span
            key={i}
            className="absolute block w-1.5 h-1.5 rounded-full bg-gold/60 animate-splash-particle"
            style={{
              left: `${10 + i * 11}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.35}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-5 right-5 z-20 tap-target px-4 py-2 rounded-full border border-forest/20 text-xs font-bold uppercase tracking-wider text-forest hover:bg-ivory-warm hover:border-forest/40 transition-all duration-300"
      >
        Skip
      </button>

      {/* Main content */}
      <div
        className={`relative z-10 flex flex-col items-center gap-5 max-w-md transition-all duration-1000 ${
          exiting ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Logo with glow ring */}
        <div className="relative animate-splash-logo-in">
          <div className="absolute inset-0 rounded-full bg-gold/20 blur-2xl scale-150 animate-splash-glow" />
          <div className="relative">
            <BrandLogo size="lg" />
          </div>
        </div>

        {/* Tagline with sprout */}
        <div className="flex items-center gap-2 text-forest animate-splash-fade-up [animation-delay:300ms]">
          <SproutIcon className="w-6 h-6 animate-sprout" />
          <span className="font-serif italic text-lg sm:text-xl text-soil">
            {siteConfig.brand.tagline}
          </span>
        </div>

        {/* Divider with expanding line */}
        <div className="h-px w-0 bg-gradient-to-r from-transparent via-gold to-transparent animate-splash-line [animation-delay:500ms]" />

        {/* Subtitle */}
        <p className="text-xs uppercase tracking-[0.16em] text-ink-muted font-semibold animate-splash-fade-up [animation-delay:700ms]">
          From Indian farms to kitchens worldwide
        </p>

        {/* Loading dots */}
        <div className="flex items-center gap-1.5 mt-2 animate-splash-fade-up [animation-delay:900ms]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-forest/60 animate-splash-dot"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}