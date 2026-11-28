'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { dict, type Lang } from '@/lib/content';

const ART: string[][] = [
  ['M110 90 L40 160 L110 230', 'M310 90 L380 160 L310 230', 'M245 60 L175 260'],
  [
    'M60 80 h170 a20 20 0 0 1 20 20 v70 a20 20 0 0 1 -20 20 h-110 l-40 34 v-34 h-20 a20 20 0 0 1 -20 -20 v-70 a20 20 0 0 1 20 -20 z',
    'M190 150 h150 a20 20 0 0 1 20 20 v62 a20 20 0 0 1 -20 20 h-14 v32 l-38 -32 h-98 a20 20 0 0 1 -20 -20 v-62 a20 20 0 0 1 20 -20 z',
  ],
  ['M40 280 H390', 'M70 280 V200 H120 V280', 'M160 280 V150 H210 V280', 'M250 280 V100 H300 V280', 'M60 170 L150 120 L240 80 L340 40', 'M310 40 H340 V70'],
  [
    'M174 160 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0',
    'M58 70 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0',
    'M318 70 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0',
    'M58 250 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0',
    'M318 250 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0',
    'M98 84 L180 140', 'M322 84 L240 140', 'M98 236 L180 180', 'M322 236 L240 180',
  ],
];

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Story({ lang }: { lang: Lang }) {
  const t = dict[lang].home.story;
  const n = t.chapters.length;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.max(0, Math.min(n - 1, Math.floor(p * n * 0.999)));
    if (next !== idx) setIdx(next);
  });
  const fade = reduce ? { duration: 0 } : { duration: 0.5, ease: EASE };

  return (
    <section aria-labelledby="story-title">
      <div className="wrap pt-28 pb-10">
        <h2 id="story-title" className="h-section text-[44px] md:text-[64px] text-navy">{t.title}</h2>
        <p className="mt-4 text-[18px] text-slate max-w-xl">{t.intro}</p>
      </div>

      <div ref={ref} style={{ height: `${n * 50 + 60}vh` }} className="relative">
        <div className="sticky top-16 h-[calc(100svh-4rem)] flex flex-col md:flex-row">
          <div className="relative md:w-1/2 h-[42%] md:h-full bg-navy text-white overflow-hidden">
            <div className="absolute top-6 left-6 md:top-10 md:left-10 flex gap-3 font-[family-name:var(--font-display)] font-semibold text-[18px] md:text-[22px]">
              {t.words.map((w, i) => (
                <span key={w} className={`transition-colors duration-500 ${i === idx || idx === n - 1 ? 'text-brass' : 'text-[#50627F]'}`}>
                  {w}
                  {i < t.words.length - 1 && <span aria-hidden="true" className="text-[#50627F]">,</span>}
                </span>
              ))}
            </div>

            <div className="absolute inset-x-0 top-12 bottom-36 md:inset-0" aria-hidden="true">
              {ART.map((paths, a) => (
                <motion.svg
                  key={a}
                  viewBox="0 0 420 320"
                  className="absolute inset-0 m-auto h-full md:h-auto md:w-[62%] max-w-[420px]"
                  fill="none"
                  stroke="#E3A83E"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ opacity: a === idx ? 1 : 0, scale: a === idx ? 1 : 0.97 }}
                  transition={fade}
                >
                  {paths.map((d, i) => (
                    <motion.path
                      key={i}
                      d={d}
                      initial={false}
                      animate={{ pathLength: reduce || a === idx ? 1 : 0 }}
                      transition={reduce ? { duration: 0 } : { duration: a === idx ? 0.9 : 0.3, delay: a === idx ? 0.05 + i * 0.05 : 0, ease: EASE }}
                    />
                  ))}
                </motion.svg>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <div className="relative h-[20px]">
                {t.chapters.map((c, i) => (
                  <motion.p key={c.big} className="absolute inset-0 text-[14px] text-[#8FA0BA]" initial={false} animate={{ opacity: i === idx ? 1 : 0 }} transition={fade}>
                    {c.when}
                  </motion.p>
                ))}
              </div>
              <div className="relative h-[60px] md:h-[100px]">
                {t.chapters.map((c, i) => (
                  <motion.p
                    key={c.big}
                    className="absolute inset-0 h-display text-[56px] md:text-[96px]"
                    initial={false}
                    animate={{ opacity: i === idx ? 1 : 0, y: i === idx ? 0 : i < idx ? -14 : 14 }}
                    transition={fade}
                  >
                    {c.big}
                  </motion.p>
                ))}
              </div>
              <div className="mt-4 h-1 rounded-full bg-white/20 overflow-hidden" aria-hidden="true">
                <motion.div className="h-full bg-brass origin-left" style={{ scaleX: reduce ? scrollYProgress : progress }} />
              </div>
            </div>
          </div>

          <div className="md:w-1/2 flex-1 relative">
            <div className="absolute inset-0" aria-live="polite">
              {t.chapters.map((c, i) => (
                <motion.div
                  key={c.big}
                  className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 max-w-[640px]"
                  initial={false}
                  animate={{ opacity: i === idx ? 1 : 0, y: i === idx ? 0 : i < idx ? -18 : 18 }}
                  transition={fade}
                  aria-hidden={i !== idx}
                  style={{ pointerEvents: i === idx ? 'auto' : 'none' }}
                >
                  <p className="text-[15px] font-semibold text-brass-ink">
                    {i + 1} / {n}, {c.where}
                  </p>
                  <h3 className="h-section mt-4 text-[34px] md:text-[48px] text-navy">{c.title}</h3>
                  <p className="mt-5 text-[18px] md:text-[19px] leading-relaxed text-slate">{c.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
