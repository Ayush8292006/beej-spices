import React, { useState } from 'react';
import { SproutIcon } from './BotanicalIcons';

/**
 * Unified MediaFrame for all product, category, story, and partnership images.
 * - Uses optimized WebP + fallback JPEG via <picture>
 * - Enforces uniform aspect ratios and 12-16px rounded corners
 * - Renders clean neutral "Image coming soon" placeholder when src is null/missing
 */
export function MediaFrame({
  src,
  fallbackSrc,
  alt,
  placeholderLabel = 'Image coming soon',
  aspect = 'aspect-[4/5]',
  rounded = 'rounded-[14px]',
  priority = false,
  width = 800,
  height = 800,
  className = '',
  imgClassName = 'object-cover',
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`relative overflow-hidden bg-ivory-warm border border-forest/10 flex flex-col items-center justify-center text-center p-5 ${aspect} ${rounded} ${className}`}
        role="img"
        aria-label={alt || placeholderLabel}
      >
        <div className="w-11 h-11 rounded-full bg-ivory border border-forest/15 flex items-center justify-center text-forest/70 mb-2.5">
          <SproutIcon className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-forest/75">
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-white border border-forest/10 ${aspect} ${rounded} ${className}`}
    >
      <picture className="block w-full h-full">
        {src.endsWith('.webp') && <source srcSet={src} type="image/webp" />}
        <img
          src={fallbackSrc || src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setErrored(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
