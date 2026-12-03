import React, { useEffect, useRef, useState } from 'react';

/**
 * Desktop-only soft Turmeric Gold cursor follower.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export function CursorFollower() {
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let hovered = false;
    let visible = false;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      const target = e.target;
      hovered = Boolean(
        target?.closest?.('a, button, [role="button"], input, select, textarea, .spice-pack-card')
      );
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const loop = () => {
      curX += (mouseX - curX) * 0.16;
      curY += (mouseY - curY) * 0.16;

      if (dotRef.current) {
        const scale = hovered ? 1.8 : 1;
        dotRef.current.style.transform = `translate3d(${curX - 14}px, ${curY - 14}px, 0) scale(${scale})`;
        dotRef.current.style.opacity = visible ? (hovered ? '0.42' : '0.26') : '0';
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-7 h-7 rounded-full bg-turmeric pointer-events-none z-[90] transition-[opacity] duration-200 will-change-transform mix-blend-multiply"
      style={{ opacity: 0 }}
    />
  );
}
