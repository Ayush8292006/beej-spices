import React from 'react';
import { siteConfig } from '../config/site.config';

/**
 * Official BEEJ — Traceable Spices brand logo.
 * Uses the exact provided brand artwork without redrawing or recolouring.
 * - On ivory/white backgrounds: blends cleanly via mix-blend-multiply.
 * - On dark green backgrounds: wrapped inside a clean light ivory container.
 */
export function BrandLogo({ onDark = false, size = 'md', className = '' }) {
  const dims =
    size === 'sm'
      ? 'h-9 w-auto'
      : size === 'lg'
        ? 'h-14 w-auto'
        : 'h-11 sm:h-12 w-auto';

  if (onDark) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-ivory px-3.5 py-2 shadow-sm border border-gold/25 ${className}`}
      >
        <picture>
          <source srcSet={siteConfig.brand.logoPath} type="image/webp" />
          <img
            src={siteConfig.brand.logoFallbackPath}
            alt="BEEJ Traceable Spices"
            width={160}
            height={86}
            className={`${dims} object-contain mix-blend-multiply select-none`}
          />
        </picture>
      </span>
    );
  }

  return (
    <picture className={`inline-flex items-center ${className}`}>
      <source srcSet={siteConfig.brand.logoPath} type="image/webp" />
      <img
        src={siteConfig.brand.logoFallbackPath}
        alt="BEEJ Traceable Spices"
        width={160}
        height={86}
        className={`${dims} object-contain mix-blend-multiply select-none`}
      />
    </picture>
  );
}
