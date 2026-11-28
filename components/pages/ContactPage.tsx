import { BOOKING, dict, EMAIL, LINKEDIN, type Lang } from '@/lib/content';
import ContactForm from '../ContactForm';

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const c = t.contactPage;
  const channels = [
    { label: t.common.book, body: c.bookBody, href: BOOKING },
    { label: EMAIL, body: t.common.email, href: `mailto:${EMAIL}` },
    { label: 'LinkedIn', body: c.linkedinBody, href: LINKEDIN },
  ];
  return (
    <>
      <section className="wrap pt-16 md:pt-24">
        <h1 className="h-display text-[52px] md:text-[80px] text-navy">{c.title}</h1>
        <p className="mt-5 text-[19px] leading-relaxed text-slate max-w-2xl">{c.intro}</p>
      </section>
      <section className="wrap pt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="bg-white border border-rule rounded-3xl p-7 md:p-10">
          <h2 className="h-section text-[28px] text-navy mb-6">{c.formTitle}</h2>
          <ContactForm lang={lang} />
        </div>
        <div>
          <h2 className="h-section text-[28px] text-navy">{c.or}</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {channels.map((ch) => (
              <li key={ch.label}>
                <a href={ch.href} className="block bg-navy text-white rounded-2xl px-6 py-5 hover:bg-harbor">
                  <span className="block font-semibold text-[18px] break-all">{ch.label}</span>
                  <span className="block text-[15px] text-mist mt-1">{ch.body}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
