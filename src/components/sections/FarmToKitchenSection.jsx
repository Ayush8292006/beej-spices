import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../../data/siteConfig';
import { images } from '../../data/images';
import { GrowingPlantIllustration, SpiceCornerArt } from '../SpiceArtwork';

gsap.registerPlugin(ScrollTrigger);

const STEPS = siteConfig.farmToKitchenSteps;

export function FarmToKitchenSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.6}`,
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
          setActiveIndex(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentStep = STEPS[activeIndex];

  return (
    <section
      ref={containerRef}
      id="farm-to-kitchen"
      aria-label="Farm to Kitchen 6-step story"
      className="relative min-h-[100svh] w-full bg-soil text-cream flex flex-col justify-center overflow-hidden texture-jute py-16 sm:py-20"
    >
      <SpiceCornerArt
        type="cardamom"
        color="#E9A21B"
        className="w-52 h-52 absolute -top-6 -left-6"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Top Header + Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="eyebrow-label text-turmeric mb-1.5">
              FARM TO KITCHEN • 6 TRACEABLE STEPS
            </p>
            <h2 className="heading-lg font-serif font-bold text-cream">
              From the Farmer&apos;s Soil to Your <em className="italic text-turmeric font-medium">Masala Dabba</em>
            </h2>
          </div>

          {/* Step Indicator Pills (Interactive fallback + visual tracker) */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setProgress(idx / (STEPS.length - 1));
                }}
                aria-label={`Step ${s.step}: ${s.title}`}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all shrink-0 ${
                  idx === activeIndex
                    ? 'bg-turmeric text-soil'
                    : idx < activeIndex
                    ? 'bg-cardamom text-cream'
                    : 'bg-cream/10 text-cream/60 hover:bg-cream/20'
                }`}
              >
                {s.step}
              </button>
            ))}
          </div>
        </div>

        {/* Continuous Progress Line */}
        <div className="w-full h-1 rounded-full bg-cream/15 overflow-hidden mb-6 sm:mb-8">
          <div
            className="h-full bg-gradient-to-r from-cardamom-light via-turmeric to-chilli transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>

        {/* Main 2-Column Pinned Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left: Crossfading Image Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[16/10] sm:aspect-[16/11] lg:aspect-[4/3] w-full rounded-3xl overflow-hidden border border-cream/15 bg-soil-light shadow-warm-lg">
              {STEPS.map((step, idx) => {
                const img = images[step.imageKey];
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={step.step}
                    src={img.url}
                    alt={img.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out will-change-transform ${
                      isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                  />
                );
              })}
              {/* Gradient + Big Step Badge overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-soil/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span className="px-3 py-1 rounded-full bg-soil/80 backdrop-blur-xs border border-turmeric/40 text-turmeric text-xs font-bold tracking-widest uppercase">
                  {currentStep.label} / 06
                </span>
                <span className="font-serif font-bold text-4xl sm:text-5xl text-cream/90 leading-none">
                  {currentStep.step}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Growing Plant Illustration + Step Content */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-row items-start sm:items-center gap-6">
            {/* Seed-to-Sprout-to-Plant Growing Illustration */}
            <div className="hidden sm:flex flex-col items-center justify-center shrink-0 p-3 rounded-3xl bg-cream/5 border border-cream/10">
              <GrowingPlantIllustration
                progress={Math.max(progress, activeIndex / (STEPS.length - 1))}
                className="w-24 h-36 lg:w-28 lg:h-44"
              />
              <span className="text-[10px] uppercase tracking-widest text-turmeric/85 font-semibold mt-1">
                Seed to Shelf
              </span>
            </div>

            {/* Active Step Copy */}
            <div className="flex-1 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-serif text-5xl sm:text-6xl font-bold text-turmeric leading-none">
                  {currentStep.step}
                </span>
                <div className="h-px flex-1 bg-cream/20" />
              </div>

              <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-cream leading-tight">
                {currentStep.title}
              </h3>

              <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
                {currentStep.description}
              </p>

              <p className="text-xs sm:text-sm text-turmeric/95 font-medium pt-1">
                {currentStep.detail}
              </p>

              {/* Compact step roadmap preview on desktop */}
              <div className="hidden lg:grid grid-cols-3 gap-2 pt-3 border-t border-cream/10">
                {STEPS.map((s, idx) => (
                  <div
                    key={s.step}
                    className={`text-xs py-1.5 px-2.5 rounded-lg transition-colors ${
                      idx === activeIndex
                        ? 'bg-turmeric/15 text-turmeric font-bold'
                        : 'text-cream/50'
                    }`}
                  >
                    {s.step}. {s.shortTitle}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
