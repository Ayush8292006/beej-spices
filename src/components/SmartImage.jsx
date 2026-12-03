import React, { useState } from 'react';
import { SeedSproutIcon } from './BrandMark';

/**
 * SmartImage:
 * - object-fit: cover
 * - lazy loading by default (eager optional for hero)
 * - smooth blur-up reveal
 * - Masala Sand (#F1E2C6) placeholder with seed icon if image fails
 */
export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  aspectClass = '',
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-sand ${aspectClass} ${className}`}
    >
      {errored ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-sand text-soil/50 p-4 text-center">
          <SeedSproutIcon className="w-10 h-10 mb-2" color="#2F5D3A" />
          <span className="text-xs font-medium tracking-wider uppercase text-soil/60">
            Beej Spices
          </span>
        </div>
      ) : (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 bg-sand animate-pulse flex items-center justify-center"
              aria-hidden="true"
            >
              <SeedSproutIcon className="w-8 h-8 opacity-20" color="#2A1A12" />
            </div>
          )}
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-sm'
            } ${imgClassName}`}
          />
        </>
      )}
    </div>
  );
}
