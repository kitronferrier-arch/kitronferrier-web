'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { dict, href, RESUME, type Lang } from '@/lib/content';

const ITEMS = ['/', 'experience', 'projects', 'spectrumvoip', 'contact'] as const;

function stripLang(path: string) {
  const p = path.replace(/^\/es(?=\/|$)/, '') || '/';
  return p.endsWith('/') ? p : p + '/';
}

export default function Nav({ lang }: { lang: Lang }) {
  const t = dict[lang].nav;
  const pathname = usePathname() || '/';
  const bare = stripLang(pathname);
  const other: Lang = lang === 'en' ? 'es' : 'en';
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const labels: Record<(typeof ITEMS)[number], string> = {
    '/': t.home,
    experience: t.experience,
    projects: t.projects,
    spectrumvoip: t.spectrumvoip,
    contact: t.contact,
  };

  const links = ITEMS.map((key) => {
    const to = href(lang, key);
    const active = key === '/' ? bare === '/' : bare === `/${key}/`;
    return { key, to, active, label: labels[key] };
  });

  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur text-white">
      <div className="wrap flex items-center justify-between gap-6 h-16">
        <Link href={href(lang, '/')} className="font-[family-name:var(--font-display)] font-semibold text-[19px] tracking-tight">
          Kitron Ferrier
        </Link>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-7 text-[15px]">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.to}
              aria-current={l.active ? 'page' : undefined}
              className={l.active ? 'text-white underline decoration-brass decoration-2 underline-offset-[10px]' : 'text-mist hover:text-white'}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={href(other, bare)} hrefLang={other} aria-label={t.otherLangLabel} className="text-[14px] text-mist hover:text-white px-2 py-2">
            {t.otherLang}
          </Link>
          <a href={RESUME} className="hidden sm:inline-flex bg-brass text-navy font-semibold text-[14px] px-4 py-2 rounded-lg hover:bg-[#ECBA5E]">
            {t.resume}
          </a>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? t.close : t.menu}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="lg:hidden border-t border-line">
          <ul className="wrap py-3 flex flex-col">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={l.to} aria-current={l.active ? 'page' : undefined} className={`block py-3 text-[17px] ${l.active ? 'text-brass' : 'text-white'}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={RESUME} className="block py-3 text-[17px] text-white">{t.resume}</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
