import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { SproutIcon } from './BotanicalIcons';
import { siteConfig } from '../config/site.config';

const SESSION_KEY = 'beej_welcome_seen_v1';
const DURATION = 3400; // ms – intro ki total length
const EXIT_MS = 1150; // curtain khulne ka time

export function WelcomeSplash() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const dismiss = () => {
    if (exiting) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setExiting(true);
    setTimeout(() => setVisible(false), reduced ? 200 : EXIT_MS);
  };

  // auto close
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(dismiss, reduced ? 600 : DURATION);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // splash ke time page scroll lock
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  if (!visible) return null;

  const words = String(siteConfig.brand.tagline || '').split(' ');

  return (
    <div
      role="dialog"
      aria-label="Welcome to Beej Spices"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ pointerEvents: exiting ? 'none' : 'auto' }}
    >
      <style>{`
        @keyframes bsRise { from{transform:translateY(110%)} to{transform:translateY(0)} }
        @keyframes bsFade { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bsLogoIn { from{opacity:0;transform:scale(.92) translateY(14px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes bsCorner { from{opacity:0;transform:scale(1.35)} to{opacity:1;transform:scale(1)} }
        @keyframes bsLine { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        @keyframes bsGrow { from{opacity:0;transform:scaleY(.2) translateY(6px)} to{opacity:1;transform:scaleY(1) translateY(0)} }
        @keyframes bsBar { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        @keyframes bsGlow { 0%,100%{opacity:.55;transform:scale(1)} 50%{opacity:.9;transform:scale(1.08)} }
        .bs-word{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.12em}
        .bs-word > span{display:inline-block;transform:translateY(110%);animation:bsRise .9s cubic-bezier(.22,1,.36,1) forwards}
        .bs-fade{opacity:0;animation:bsFade .9s cubic-bezier(.22,1,.36,1) forwards}
        .bs-corner{position:absolute;width:22px;height:22px;opacity:0;animation:bsCorner .9s cubic-bezier(.22,1,.36,1) forwards}
        @media (prefers-reduced-motion: reduce){
          .bs-word > span,.bs-fade,.bs-corner{animation-duration:.01s;animation-delay:0s !important}
        }
      `}</style>

      {/* Curtain panels (exit pe left/right khulte hain) */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#0d1a13]"
        style={{
          transform: exiting ? 'translate3d(-101%,0,0)' : 'translate3d(0,0,0)',
          transition: `transform ${reduced ? 0 : 950}ms cubic-bezier(.76,0,.24,1) ${reduced ? 0 : 250}ms`,
          willChange: 'transform',
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#0d1a13]"
        style={{
          transform: exiting ? 'translate3d(101%,0,0)' : 'translate3d(0,0,0)',
          transition: `transform ${reduced ? 0 : 950}ms cubic-bezier(.76,0,.24,1) ${reduced ? 0 : 250}ms`,
          willChange: 'transform',
        }}
      />

      {/* Content */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        style={{
          opacity: exiting ? 0 : 1,
          transform: exiting ? 'scale(0.98)' : 'scale(1)',
          transition: 'opacity 450ms ease, transform 450ms ease',
        }}
      >
        {/* soft breathing glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 w-[620px] h-[620px] max-w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,162,74,0.22) 0%, rgba(201,162,74,0) 62%)',
            animation: 'bsGlow 4.2s ease-in-out infinite',
          }}
        />

        {/* top micro text */}
        <p
          className="bs-fade absolute top-6 left-6 text-[10px] sm:text-xs tracking-[0.4em] uppercase text-ivory/60"
          style={{ animationDelay: '200ms' }}
        >
          Traceable Spices
        </p>

        {/* Skip */}
        <button
          type="button"
          onClick={dismiss}
          className="bs-fade absolute top-4 right-4 z-20 tap-target px-3 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-ivory/70 hover:text-gold transition-colors inline-flex items-center gap-2"
          style={{ animationDelay: '600ms' }}
        >
          Skip <span aria-hidden>→</span>
        </button>

        {/* Logo card with corner brackets */}
        <div className="relative" style={{ animation: 'bsLogoIn 1.1s cubic-bezier(.22,1,.36,1) .25s both' }}>
          <span className="bs-corner -top-3 -left-3 border-t border-l border-gold" style={{ animationDelay: '0.9s' }} />
          <span className="bs-corner -top-3 -right-3 border-t border-r border-gold" style={{ animationDelay: '1.0s' }} />
          <span className="bs-corner -bottom-3 -left-3 border-b border-l border-gold" style={{ animationDelay: '1.1s' }} />
          <span className="bs-corner -bottom-3 -right-3 border-b border-r border-gold" style={{ animationDelay: '1.2s' }} />
          <div className="rounded-[18px] bg-ivory px-9 py-8 sm:px-12 sm:py-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]">
            <BrandLogo size="lg" />
          </div>
        </div>

        {/* Sprout */}
        <div
          className="mt-9 text-gold origin-bottom"
          style={{ animation: 'bsGrow .9s cubic-bezier(.22,1,.36,1) 1.2s both' }}
        >
          <SproutIcon className="w-6 h-6" />
        </div>

        {/* Tagline – word by word mask reveal */}
        <h2 className="mt-3 font-serif italic text-ivory text-[1.7rem] sm:text-4xl leading-tight max-w-[90vw]">
          {words.map((w, i) => (
            <span key={`${w}-${i}`} className="bs-word mr-[0.28em]">
              <span style={{ animationDelay: `${1.35 + i * 0.13}s` }}>{w}</span>
            </span>
          ))}
        </h2>

        {/* gold line */}
        <div
          className="mt-6 h-px w-40 sm:w-56 origin-center"
          style={{
            background: 'linear-gradient(90deg, transparent, #c9a24a, transparent)',
            transform: 'scaleX(0)',
            animation: 'bsLine 1.1s cubic-bezier(.22,1,.36,1) 1.9s forwards',
          }}
        />

        {/* subline */}
        <p
          className="bs-fade mt-5 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-ivory/70"
          style={{ animationDelay: '2.1s' }}
        >
          From Indian farms to kitchens worldwide
        </p>

        {/* progress line */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[140px] sm:w-[200px] h-px bg-ivory/15 overflow-hidden">
          <div
            className="h-full w-full origin-left bg-gold"
            style={{
              transform: 'scaleX(0)',
              animation: `bsBar ${DURATION - 300}ms cubic-bezier(.4,0,.2,1) .2s forwards`,
            }}
          />
        </div>
      </div>
    </div>
  );
}