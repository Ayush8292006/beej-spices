import React, { useRef, useState, useEffect } from 'react';

/**
 * Horizontal swipe carousel with scroll-snap (85% card width with peek on phones)
 * plus accessible dot indicators.
 */
export function SwipeCarousel({
  children,
  itemCount,
  className = '',
  dotColor = 'dark',
  ariaLabel = 'Swipeable items',
}) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const card = el.firstElementChild;
      if (!card) return;
      const step = card.getBoundingClientRect().width + 14;
      if (step <= 0) return;
      const idx = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(itemCount - 1, idx)));
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [itemCount]);

  const scrollTo = (idx) => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 14;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
  };

  const activeDot =
    dotColor === 'light'
      ? 'bg-turmeric w-6'
      : 'bg-chilli w-6';
  const inactiveDot =
    dotColor === 'light'
      ? 'bg-cream/35 w-2'
      : 'bg-soil/25 w-2';

  return (
    <div className={className}>
      <div
        ref={scrollRef}
        className="snap-carousel -mx-4 px-4 pb-2"
        role="region"
        aria-label={ariaLabel}
      >
        {children}
      </div>
      {itemCount > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4" role="tablist">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-selected={activeIndex === idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? activeDot : inactiveDot
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
