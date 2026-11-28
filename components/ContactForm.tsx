'use client';

import { useState } from 'react';
import { dict, EMAIL, type Lang } from '@/lib/content';

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = dict[lang].contactPage;
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [msg, setMsg] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${lang === 'es' ? 'Mensaje de' : 'Message from'} ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const field = 'w-full rounded-xl border border-rule bg-white px-4 py-3 text-[16px] text-ink focus:border-navy outline-none';

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="cf-name" className="block text-[15px] font-semibold text-navy mb-2">{t.name}</label>
        <input id="cf-name" required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="cf-email" className="block text-[15px] font-semibold text-navy mb-2">{t.email}</label>
        <input id="cf-email" type="email" required value={from} onChange={(e) => setFrom(e.target.value)} className={field} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="cf-msg" className="block text-[15px] font-semibold text-navy mb-2">{t.message}</label>
        <textarea id="cf-msg" required rows={6} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="bg-navy text-white font-semibold text-[16px] px-6 py-3.5 rounded-xl hover:bg-harbor">{t.send}</button>
        <p className="text-[14px] text-slate">{t.note}</p>
      </div>
    </form>
  );
}
