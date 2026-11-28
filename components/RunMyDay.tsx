'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { dict, type Lang } from '@/lib/content';

export default function RunMyDay({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const t = dict[lang].demo;
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const n = t.steps.length;

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    setStep(0);
    setRunning(true);
    let s = 0;
    timer.current = setInterval(() => {
      s += 1;
      if (s >= n) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setRunning(false);
      } else setStep(s);
    }, reduce ? 500 : 1300);
  };

  const finished = step >= n - 1 && !running;
  const current = step < 0 ? t.idle : t.steps[Math.min(step, n - 1)];
  const progress = step < 0 ? 0 : ((Math.min(step, n - 1) + (running ? 0.5 : 1)) / n) * 100;

  return (
    <div className="bg-navy text-white rounded-3xl p-6 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h3 className="h-section text-[32px] md:text-[44px]">{t.title}</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-mist">{t.body}</p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="bg-brass text-navy font-semibold text-[16px] px-6 py-4 rounded-xl min-h-12 hover:bg-[#ECBA5E] disabled:opacity-60 disabled:cursor-default"
        >
          {running ? `${t.running}…` : finished ? t.again : t.run}
        </button>
      </div>

      <div className={`mt-8 grid gap-6 ${compact ? 'lg:grid-cols-[1fr_1fr]' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
        <ol className="flex flex-col gap-3" aria-label={t.title}>
          {t.steps.map((s, i) => {
            const done = step > i || (step === i && !running);
            const active = step === i && running;
            return (
              <li
                key={s.title}
                className={`flex items-start gap-4 rounded-2xl border px-5 py-4 transition-all duration-500 ${
                  active ? 'border-brass bg-navy-2 lg:translate-x-1.5' : 'border-line bg-[#132A4B]'
                } ${done || active ? 'opacity-100' : 'opacity-60'}`}
                aria-current={active ? 'step' : undefined}
              >
                <span
                  className={`flex-none w-8 h-8 rounded-full border-2 flex items-center justify-center text-[13px] font-semibold transition-colors duration-500 ${
                    done ? 'bg-brass border-brass text-navy' : active ? 'border-brass text-brass' : 'border-[#50627F] text-[#8FA0BA]'
                  }`}
                >
                  {done ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span>
                  <span className="block font-semibold text-[17px]">{s.title}</span>
                  {!compact && <span className="block text-[14px] leading-snug text-[#AEBBD0] mt-1">{s.detail}</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="bg-white text-ink rounded-2xl p-6 md:p-8 flex flex-col gap-5" aria-live="polite">
          <div className="flex items-center justify-between text-[13px] text-slate">
            <span className="font-semibold">{t.output}</span>
            <span>{t.sample}</span>
          </div>
          <div className="h-1.5 rounded-full bg-rule overflow-hidden">
            <div className="h-full bg-brass rounded-full transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.headline}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-3"
            >
              <p className="h-section text-[26px] md:text-[30px] text-navy">{current.headline}</p>
              <ul className="flex flex-col gap-2.5">
                {current.lines.map((line) => (
                  <li key={line} className="flex items-center gap-3 bg-paper rounded-xl px-4 py-3 text-[15px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F7A4D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                    {line}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
