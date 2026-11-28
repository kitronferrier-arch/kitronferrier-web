'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function HeroIntro({ headline }: { headline: string }) {
  const reduce = useReducedMotion();
  const words = headline.split(' ');
  return (
    <h1 className="h-display text-[44px] sm:text-[60px] lg:text-[76px]" aria-label={headline}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block mr-[0.22em]"
          initial={reduce ? false : { opacity: 0, y: '0.5em' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {w}
        </motion.span>
      ))}
    </h1>
  );
}
