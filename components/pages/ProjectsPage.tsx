'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { dict, href, RESUME, type Lang } from '@/lib/content';
import { JAY, ORDER, projectsDict, type Category, type ProjectId } from '@/lib/projects';

type Filter = 'all' | Category;
const FILTERS: Filter[] = ['all', 'ai', 'analysis', 'launched', 'sales'];
const isId = (s: string): s is ProjectId => ORDER.some((o) => o.id === s);

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const t = projectsDict[lang];
  const common = dict[lang].common;
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const [sel, setSel] = useState<ProjectId | null>(null);
  const caseRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const list = useMemo(() => (filter === 'all' ? ORDER : ORDER.filter((o) => o.cat === filter)), [filter]);

  const open = useCallback(
    (id: ProjectId, scroll = true) => {
      setSel(id);
      if (typeof window !== 'undefined') window.history.replaceState(null, '', `#${id}`);
      if (scroll) {
        requestAnimationFrame(() => {
          caseRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          headingRef.current?.focus({ preventScroll: true });
        });
      }
    },
    [reduce],
  );

  const close = useCallback(() => {
    const was = sel;
    setSel(null);
    window.history.replaceState(null, '', window.location.pathname);
    if (was) requestAnimationFrame(() => document.getElementById(`card-${was}`)?.focus());
  }, [sel]);

  const step = useCallback(
    (d: number) => {
      const L = list.length ? list : ORDER;
      const i = L.findIndex((o) => o.id === sel);
      const next = L[(i + d + L.length) % L.length];
      open(next.id);
    },
    [list, sel, open],
  );

  // Deep links: /projects/#appointment-prep opens that project.
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (isId(h)) open(h);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [open]);

  // Arrow keys move through projects while one is open; Escape closes it.
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel, step, close]);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    if (sel && f !== 'all' && ORDER.find((o) => o.id === sel)?.cat !== f) close();
  };

  const cur = sel ? ORDER.find((o) => o.id === sel)! : null;
  const curItem = cur ? t.items[cur.id] : null;
  const pos = cur ? Math.max(0, list.findIndex((o) => o.id === cur.id)) + 1 : 0;

  return (
    <>
      <section className="wrap pt-16 md:pt-24">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-slate">{t.kicker}</p>
        <h1 className="h-display mt-4 text-[44px] sm:text-[56px] md:text-[80px] text-navy max-w-4xl">{t.title}</h1>
        <p className="mt-6 text-[19px] leading-relaxed text-slate max-w-2xl">{t.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => { setFilter('all'); open(ORDER[0].id); }}
            className="bg-brass text-navy font-semibold text-[16px] px-6 py-3.5 rounded-xl min-h-12 hover:bg-[#ECBA5E]"
          >
            {t.walk}
          </button>
          <a href={RESUME} className="inline-flex items-center bg-white text-navy border border-rule font-semibold text-[16px] px-6 py-3.5 rounded-xl min-h-12 hover:bg-[#EEF2F7]">
            {common.downloadResume}
          </a>
        </div>
      </section>

      <section className="wrap pt-12">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {t.stats.map((s) => (
            <li key={s.label} className="bg-white rounded-2xl px-5 py-5">
              <span className="block h-display text-[38px] text-navy leading-none">{s.n}</span>
              <span className="block mt-2 text-[15px] text-slate">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-10" aria-label={t.ui.filterLabel}>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const count = f === 'all' ? ORDER.length : ORDER.filter((o) => o.cat === f).length;
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => pickFilter(f)}
                className={`min-h-11 px-4 rounded-xl text-[15px] font-semibold border transition-colors ${
                  on ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-rule hover:border-navy'
                }`}
              >
                {t.cats[f]} <span className="font-medium opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {cur && curItem && (
        <section
          ref={caseRef}
          aria-labelledby="case-title"
          className="wrap pt-8 scroll-mt-20"
        >
          <div className="bg-navy text-white rounded-3xl p-5 sm:p-8 md:p-11">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-brass text-navy text-[12px] font-bold uppercase tracking-[0.06em] rounded-full px-3 py-1.5">{t.catOne[cur.cat]}</span>
              <span className="text-[14px] text-mist">
                {t.ui.project} {pos} {t.ui.of} {list.length}
              </span>
              <div className="flex-1" />
              <div className="grid grid-cols-3 gap-2 w-full sm:flex sm:w-auto">
                <button type="button" onClick={() => step(-1)} aria-label={t.ui.prevLabel} className="min-h-11 px-2.5 sm:px-4 whitespace-nowrap rounded-xl border border-line text-[14px] sm:text-[15px] font-semibold hover:bg-navy-2">
                  ← {t.ui.prev}
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t.ui.nextLabel} className="min-h-11 px-2.5 sm:px-4 whitespace-nowrap rounded-xl bg-brass text-navy text-[14px] sm:text-[15px] font-semibold hover:bg-[#ECBA5E]">
                  {t.ui.next} →
                </button>
                <button type="button" onClick={close} aria-label={t.ui.closeLabel} className="min-h-11 px-2.5 sm:px-4 whitespace-nowrap rounded-xl border border-line text-[14px] sm:text-[15px] font-semibold hover:bg-navy-2">
                  {t.ui.close}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cur.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.3fr] items-start"
              >
                <div className="flex flex-col gap-6 min-w-0">
                  <h2 id="case-title" ref={headingRef} tabIndex={-1} className="h-section text-[34px] md:text-[46px] outline-none">
                    {curItem.title}
                  </h2>
                  {curItem.badge && (
                    <p><span className="inline-block bg-navy-2 border border-line text-[#F5D592] text-[13px] font-semibold rounded-full px-3 py-1.5">{curItem.badge}</span></p>
                  )}
                  <Block label={t.ui.problem}>{curItem.problem}</Block>
                  <Block label={t.ui.built}>{curItem.built}</Block>
                  <Block label={t.ui.result} strong>{curItem.result}</Block>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-brass">{t.ui.tools}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {curItem.tools.map((x) => (
                        <li key={x} className="bg-[#17304F] text-[#DCE3ED] text-[13px] font-semibold rounded-full px-3 py-1.5">{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="min-w-0">
                  <Demo id={cur.id} lang={lang} />
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="hidden lg:block mt-8 text-[13px] text-[#8FA0BA]">{t.ui.keys}</p>
          </div>
        </section>
      )}

      <section className="wrap pt-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((o) => {
            const it = t.items[o.id];
            const on = o.id === sel;
            return (
              <li key={o.id} className="flex">
                <button
                  id={`card-${o.id}`}
                  type="button"
                  onClick={() => open(o.id)}
                  aria-current={on ? 'true' : undefined}
                  className={`group w-full text-left bg-white rounded-2xl p-6 md:p-7 flex flex-col gap-3 border-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,35,64,0.10)] ${
                    on ? 'border-brass' : 'border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3 w-full">
                    <span className="h-display text-[15px] text-brass-ink">{String(ORDER.findIndex((x) => x.id === o.id) + 1).padStart(2, '0')}</span>
                    <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate">{t.catOne[o.cat]}</span>
                    {it.badge && <span className="ml-auto bg-[#FFF4DE] text-[#6B4A0E] text-[12px] font-semibold rounded-full px-2.5 py-1">{it.badge}</span>}
                  </span>
                  <span className="h-section text-[24px] text-navy">{it.title}</span>
                  <span className="text-[15px] leading-relaxed text-slate">{it.blurb}</span>
                  <span className="mt-auto pt-2 text-[15px] font-semibold text-navy">
                    {t.ui.seeIt} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-center text-[14px] text-slate">{t.ui.footnote}</p>
      </section>
    </>
  );
}

function Block({ label, strong, children }: { label: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-brass">{label}</p>
      <p className={`mt-1.5 text-[16px] leading-relaxed ${strong ? 'text-white font-medium' : 'text-[#DCE3ED]'}`}>{children}</p>
    </div>
  );
}

/* ---------- Demos ---------- */

function Panel({ title, tag, action, children }: { title: string; tag?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white text-ink rounded-2xl p-5 sm:p-7 flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="h-section text-[22px] text-navy">{title}</h3>
        {tag && <span className="bg-[#EEF2F7] text-slate text-[12px] font-semibold rounded-full px-2.5 py-1">{tag}</span>}
        {action && <div className="sm:ml-auto w-full sm:w-auto">{action}</div>}
      </div>
      {children}
    </div>
  );
}

const btnGold = 'w-full sm:w-auto bg-brass text-navy font-semibold text-[15px] px-5 rounded-xl min-h-11 hover:bg-[#ECBA5E] disabled:opacity-60';
const seg = (on: boolean) =>
  `min-h-11 px-3.5 rounded-xl text-[14px] font-semibold border transition-colors ${on ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-rule hover:border-navy'}`;

function Demo({ id, lang }: { id: ProjectId; lang: Lang }) {
  switch (id) {
    case 'appointment-prep': return <PrepDemo lang={lang} />;
    case 'field-book': return <FieldDemo lang={lang} />;
    case 'quote-builder': return <QuoteDemo lang={lang} />;
    case 'install-digest': return <DigestDemo lang={lang} />;
    case 'claude-explainer': return <VideoDemo lang={lang} />;
    case 'win-analysis': return <WinDemo lang={lang} />;
    case 'kitronferrier-com': return <SiteDemo lang={lang} />;
    case 'jaylineferrier-com': return <JayDemo lang={lang} />;
    case 'sales-deck': return <DeckDemo lang={lang} />;
    case 'hardware-flyer': return <FlyerDemo lang={lang} />;
    case 'simply-cvr': return <CvrDemo lang={lang} />;
  }
}

function Check({ color = '#1F7A4D' }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function PrepDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.prep;
  const sample = projectsDict[lang].ui.sample;
  const reduce = useReducedMotion();
  const [k, setK] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const n = d.steps.length;
  const run = () => {
    if (timer.current) clearInterval(timer.current);
    let s = 0;
    setK(0);
    timer.current = setInterval(() => {
      s += 1;
      setK(s);
      if (s >= n && timer.current) { clearInterval(timer.current); timer.current = null; }
    }, reduce ? 250 : 650);
  };
  const running = k >= 0 && k < n;
  return (
    <Panel
      title={d.title}
      tag={sample}
      action={<button type="button" onClick={run} disabled={running} className={btnGold}>{running ? d.running : k >= n ? d.again : d.run}</button>}
    >
      <ol className="flex flex-col gap-2" aria-live="polite">
        {d.steps.map((label, i) => {
          const done = k > i;
          const active = k === i;
          return (
            <li key={label} className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3">
              <span className={`w-2.5 h-2.5 rounded-full flex-none transition-colors ${done ? 'bg-[#1F7A4D]' : active ? 'bg-brass' : 'bg-[#C3CCD8]'}`} aria-hidden="true" />
              <span className="flex-1 text-[15px]">{label}</span>
              <span className="text-[13px] text-slate">{done ? d.done : active ? d.working : d.waiting}</span>
            </li>
          );
        })}
      </ol>
      {k < 0 && <p className="text-[15px] text-slate">{d.idle}</p>}
      {k >= n && (
        <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="border border-rule rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-navy text-white rounded-xl px-4 py-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-brass">{d.leaveBy}</p>
              <p className="h-display text-[20px] sm:text-[26px] whitespace-nowrap">{d.leaveTime}</p>
            </div>
            <div className="bg-paper rounded-xl px-4 py-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate">{d.drive}</p>
              <p className="h-display text-[20px] sm:text-[26px] whitespace-nowrap text-navy">{d.driveTime}</p>
            </div>
          </div>
          <ul className="flex flex-col">
            {d.appts.map((a) => (
              <li key={a.name} className="flex gap-4 py-3 border-t border-rule">
                <span className="w-[76px] flex-none h-section text-[15px] text-navy pt-0.5">{a.time}</span>
                <span className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="font-semibold">{a.name}</span>
                  <span className="text-[14px] text-slate">{a.addr}</span>
                  <span className="text-[14px] text-slate">{d.notes}: {a.notes}</span>
                  {a.old && <span className="text-[13px] bg-[#FFF4DE] text-[#6B4A0E] rounded-lg px-3 py-1.5">{d.fixed.replace('{old}', a.old)}</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[15px] font-semibold text-navy underline decoration-brass decoration-2 underline-offset-4">{d.route} →</p>
        </motion.div>
      )}
    </Panel>
  );
}

function FieldDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.field;
  const sample = projectsDict[lang].ui.sample;
  const reduce = useReducedMotion();
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  const run = () => {
    setState('busy');
    t.current = setTimeout(() => setState('done'), reduce ? 200 : 900);
  };
  return (
    <Panel title={d.title} tag={sample}>
      <div className="bg-paper rounded-2xl px-5 py-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate">{d.say}</p>
        <p className="mt-1.5 text-[16px] leading-relaxed">{d.quote}</p>
      </div>
      <div>
        <button type="button" onClick={run} disabled={state === 'busy'} className={btnGold}>
          {state === 'busy' ? d.busy : state === 'done' ? `${d.done} ✓` : d.run}
        </button>
      </div>
      <div aria-live="polite">
        {state === 'done' && (
          <motion.dl initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="border border-rule rounded-2xl overflow-hidden">
            {d.rows.map((r, i) => (
              <div key={r.k} className={`flex flex-wrap gap-x-4 gap-y-1 px-4 py-3 ${i ? 'border-t border-rule' : ''}`}>
                <dt className="w-[120px] flex-none text-[13px] font-semibold text-slate pt-0.5">{r.k}</dt>
                <dd className="flex-1 min-w-[200px] text-[15px] flex items-start gap-2">
                  {i === d.rows.length - 1 && <Check />}
                  {r.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </Panel>
  );
}

const TAX: Record<string, number> = { TX: 0.0825, AL: 0.09, GA: 0.07, FL: 0.07 };

function QuoteDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.quote;
  const [seats, setSeats] = useState(8);
  const [st, setSt] = useState('TX');
  const fmt = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const rate = TAX[st];
  const rateLabel = `${+(rate * 100).toFixed(2)}%`;
  return (
    <Panel title={d.title} tag={d.sample}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold text-slate">{d.phones}</span>
          <button type="button" aria-label={d.fewer} onClick={() => setSeats((s) => Math.max(1, s - 1))} className={`${seg(false)} w-11 px-0`}>−</button>
          <output aria-live="polite" className="h-display text-[24px] w-9 text-center text-navy">{seats}</output>
          <button type="button" aria-label={d.more} onClick={() => setSeats((s) => Math.min(50, s + 1))} className={`${seg(false)} w-11 px-0`}>+</button>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[14px] font-semibold text-slate">{d.state}</span>
          {Object.keys(TAX).map((c) => (
            <button key={c} type="button" aria-pressed={st === c} onClick={() => setSt(c)} className={seg(st === c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {d.options.map((o) => {
          const sub = o.per * seats;
          const fees = sub * 0.1;
          const tax = (sub + fees) * rate;
          return (
            <div key={o.name} className="border border-rule rounded-2xl p-4 flex flex-col gap-2 text-[14px]">
              <div className="flex items-baseline justify-between gap-2">
                <span className="h-section text-[18px] text-navy">{o.name}</span>
                <span className="text-[13px] text-slate">{o.term}</span>
              </div>
              <Row k={d.service.replace('{per}', fmt(o.per))} v={fmt(sub)} />
              <Row k={d.fees} v={fmt(fees)} />
              <Row k={d.tax.replace('{rate}', rateLabel)} v={fmt(tax)} />
              <div className="flex justify-between items-baseline pt-2 border-t border-rule">
                <span className="font-semibold">{d.total}</span>
                <span className="h-display text-[22px] text-navy">{fmt(sub + fees + tax)}</span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-[13px] text-slate">{d.note}</p>
    </Panel>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-slate">{k}</span>
      <span className="tabular-nums">{v}</span>
    </div>
  );
}

function DigestDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.digest;
  const sample = projectsDict[lang].ui.sample;
  return (
    <Panel title={d.title} tag={sample}>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-navy text-white rounded-xl px-4 py-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-brass">{d.funding}</p>
          <p className="h-display text-[26px]">{d.fundingValue}</p>
        </div>
        <div className="bg-paper rounded-xl px-4 py-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate">{d.installs}</p>
          <p className="h-display text-[26px] text-navy">{d.installsValue}</p>
        </div>
      </div>
      <div className="overflow-x-auto border border-rule rounded-2xl">
        <table className="w-full min-w-[520px] text-[14px]">
          <thead className="bg-paper text-[12px] uppercase tracking-[0.06em] text-slate">
            <tr>
              {d.cols.map((c, i) => (
                <th key={c} scope="col" className={`px-4 py-2.5 font-bold ${i === d.cols.length - 1 ? 'text-right' : 'text-left'}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((r) => (
              <tr key={r.name} className="border-t border-rule">
                <th scope="row" className="px-4 py-3 text-left font-semibold">{r.name}</th>
                <td className="px-4 py-3">
                  <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold ${r.fund ? 'bg-[#FFF4DE] text-[#6B4A0E]' : 'bg-[#EEF2F7] text-navy'}`}>{r.stage}</span>
                </td>
                <td className="px-4 py-3">{r.install}</td>
                <td className="px-4 py-3">{r.trial}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function WinDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.win;
  const reduce = useReducedMotion();
  const [view, setView] = useState<'ind' | 'st'>('ind');
  const src = view === 'ind' ? d.ind : d.st;
  const max = Math.max(...src.map((x) => x[1]));
  return (
    <Panel
      title={d.title}
      action={
        <div className="flex gap-2">
          <button type="button" aria-pressed={view === 'ind'} onClick={() => setView('ind')} className={seg(view === 'ind')}>{d.byInd}</button>
          <button type="button" aria-pressed={view === 'st'} onClick={() => setView('st')} className={seg(view === 'st')}>{d.bySt}</button>
        </div>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {src.map(([label, n]) => (
          <li key={`${view}-${label}`} className="grid grid-cols-[1fr_2rem] sm:grid-cols-[13rem_1fr_2rem] items-center gap-x-3 gap-y-1">
            <span className="col-span-2 sm:col-span-1 text-[14px] leading-tight">{label}</span>
            <span className="h-6 rounded-md bg-[#EEF2F7] overflow-hidden" aria-hidden="true">
              <motion.span
                className="block h-full rounded-md bg-navy"
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${Math.round((n / max) * 100)}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </span>
            <span className="h-display text-[17px] text-navy text-right">{n}</span>
          </li>
        ))}
      </ul>
      <p className="text-[13px] text-slate">{d.note}</p>
    </Panel>
  );
}

function SiteDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.site;
  return (
    <Panel title={d.title}>
      <ul className="flex flex-col gap-3">
        {d.feats.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[15px]"><Check color="#0F2340" />{f}</li>
        ))}
      </ul>
      <Link href={href(lang, '/')} className="self-start font-semibold text-[15px] text-navy underline decoration-brass decoration-2 underline-offset-4">{d.home} →</Link>
    </Panel>
  );
}

function JayDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.jay;
  const reduce = useReducedMotion();
  const [l, setL] = useState<Lang>(lang);
  const j = JAY[l];
  return (
    <Panel
      title={d.title}
      action={
        <div className="flex gap-2">
          <button type="button" aria-pressed={l === 'en'} onClick={() => setL('en')} className={seg(l === 'en')}>English</button>
          <button type="button" aria-pressed={l === 'es'} onClick={() => setL('es')} className={seg(l === 'es')}>Español</button>
        </div>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={l}
          lang={l}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-[#F7F1EA] text-[#4A3438] rounded-2xl p-6 sm:p-8 flex flex-col gap-3"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#8C4D58]">{j.kicker}</p>
          <p className="font-[family-name:var(--font-sv-accent)] italic text-[32px] sm:text-[38px] leading-[1.1]">{j.head}</p>
          <p className="text-[15px] leading-relaxed">{j.sub}</p>
          <p><span className="inline-block bg-[#8C4D58] text-white rounded-full px-5 py-2.5 text-[14px] font-semibold">{j.cta}</span></p>
        </motion.div>
      </AnimatePresence>
      <p className="text-[13px] text-slate">{d.note}</p>
    </Panel>
  );
}

function DeckDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.deck;
  return (
    <Panel title={d.title}>
      <p className="text-[15px] text-slate -mt-2">{d.intro}</p>
      <div className="rounded-xl overflow-hidden border border-rule bg-[#F9FCFE]">
        <iframe src="/deck/" title={d.title} loading="lazy" className="block w-full aspect-[16/9] min-h-[200px]" allow="fullscreen" />
      </div>
      <a href="/deck/" target="_blank" rel="noopener" className="self-start font-semibold text-[15px] text-navy underline decoration-brass decoration-2 underline-offset-4">{d.open} ↗</a>
    </Panel>
  );
}

function FlyerDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.flyer;
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <Panel
      title={d.title}
      action={
        picked.length > 0 ? (
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-semibold text-navy" aria-live="polite">{d.selected.replace('{n}', String(picked.length))}</span>
            <button type="button" onClick={() => setPicked([])} className={seg(false)}>{d.clear}</button>
          </div>
        ) : undefined
      }
    >
      <p className="text-[15px] text-slate -mt-2">{d.tip}</p>
      <div className="flex flex-col gap-5">
        {d.groups.map((g) => (
          <fieldset key={g.cat}>
            <legend className="text-[12px] font-bold uppercase tracking-[0.08em] text-navy">{g.cat}</legend>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {g.items.map(([id, name]) => {
                const on = picked.includes(id);
                return (
                  <label key={id} className={`cursor-pointer rounded-xl border-2 bg-white p-2 flex flex-col gap-2 transition-colors ${on ? 'border-brass' : 'border-rule hover:border-[#B9C3D2]'}`}>
                    <img src={`/img/hardware/${id}.webp`} alt="" width={320} height={320} loading="lazy" className="w-full aspect-square object-contain rounded-lg" />
                    <span className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-ink">
                      <input type="checkbox" checked={on} onChange={() => toggle(id)} className="mt-0.5 w-4 h-4 flex-none accent-[#0F2340]" />
                      {name}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <p className="text-[13px] text-slate">{d.note}</p>
    </Panel>
  );
}

function VideoDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.video;
  return (
    <Panel title={d.title}>
      <div className="self-center w-full max-w-[340px] rounded-2xl overflow-hidden border border-rule bg-[#F4EFE6]">
        <video
          src="/video/intro-to-claude.mp4"
          poster="/video/intro-to-claude-poster.jpg"
          controls
          playsInline
          preload="none"
          className="block w-full aspect-[9/16]"
        />
      </div>
      <p className="text-[13px] text-slate text-center">{d.note}</p>
    </Panel>
  );
}

function CvrDemo({ lang }: { lang: Lang }) {
  const d = projectsDict[lang].demos.cvr;
  return (
    <Panel title={d.title}>
      <ol className="grid gap-3 sm:grid-cols-2">
        {d.steps.map((s, i) => (
          <li key={s.t} className="bg-paper rounded-xl p-4 flex flex-col gap-2">
            <span className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center h-section text-[15px]" aria-hidden="true">{i + 1}</span>
            <span className="font-semibold text-[15px]">{s.t}</span>
            <span className="text-[14px] leading-relaxed text-slate">{s.d}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
