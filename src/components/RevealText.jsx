import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Masked split-text heading reveal (uses transform + opacity only for 60fps).
 * Uses immediate animation for h1 / hero headings so they never stall at opacity 0,
 * and reliable viewport amount: 0.05 for scroll-revealed headings.
 */
export function RevealHeading({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const contentLines = Array.isArray(lines) ? lines : [lines];
  const playImmediately = immediate || Tag === 'h1';

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {contentLines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {contentLines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: '80%', opacity: 0 }}
            animate={playImmediately ? { y: '0%', opacity: 1 } : undefined}
            whileInView={playImmediately ? undefined : { y: '0%', opacity: 1 }}
            viewport={playImmediately ? undefined : { once: true, amount: 0.05 }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
