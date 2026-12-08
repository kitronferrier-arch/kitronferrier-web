import Link from 'next/link';
import { BOOKING, dict, EMAIL, href, RESUME, type Lang } from '@/lib/content';
import HeroIntro from '../HeroIntro';
import CountUp from '../CountUp';
import Story from '../Story';
import RunMyDay from '../RunMyDay';

export default function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const h = t.home;
  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap pt-14 pb-28 md:pt-20 md:pb-36 grid gap-12 lg:grid-cols-[1.35fr_1fr] items-center">
          <div>
            <p className="text-[16px] text-brass font-medium">{h.role}</p>
            <div className="mt-5">
              <HeroIntro headline={h.headline} />
            </div>
            <p className="mt-7 text-[18px] md:text-[20px] leading-relaxed text-mist max-w-[560px]">{h.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={BOOKING} className="bg-brass text-navy font-semibold text-[16px] px-6 py-3.5 rounded-xl hover:bg-[#ECBA5E]">{t.common.book}</a>
              <a href={RESUME} className="border border-[#50627F] text-white font-medium text-[16px] px-6 py-3.5 rounded-xl hover:border-white">{t.common.downloadResume}</a>
            </div>
          </div>
          <div className="relative max-w-[440px] w-full justify-self-center lg:justify-self-end">
            <img src="/img/headshot.jpg" alt="Kitron Ferrier" width={1280} height={1229} className="w-full aspect-square object-cover rounded-[28px]" />
          </div>
        </div>
      </section>

      <section aria-label="Results" className="wrap -mt-14 relative">
        <dl className="bg-white rounded-3xl border border-rule grid grid-cols-2 lg:grid-cols-4">
          {h.stats.map((s, i) => (
            <div key={i} className={`p-6 md:p-8 ${i % 2 ? 'border-l border-rule' : ''} ${i > 1 ? 'border-t lg:border-t-0 border-rule' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block h-display text-[40px] md:text-[52px] text-navy">
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </span>
                <span className="block mt-2 text-[15px] leading-snug text-slate">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Story lang={lang} />

      <section className="wrap pt-28" aria-labelledby="road-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-end">
          <div>
            <h2 id="road-title" className="h-section text-[40px] md:text-[52px] text-navy">{h.road.title}</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-slate max-w-xl">{h.road.body}</p>
          </div>
          <dl className="grid grid-cols-3 gap-4">
            {h.road.figures.map((f) => (
              <div key={f.label} className="border-t-2 border-navy pt-4">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block h-display text-[38px] md:text-[56px] text-navy">{f.value}</span>
                  <span className="block mt-1 text-[14px] md:text-[15px] text-slate">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-12 grid gap-4 grid-cols-2 md:grid-cols-[1.25fr_1fr_1fr]">
          {[
            { src: '/img/boardwalk.jpg', alt: h.road.photos[0], pos: 'object-[50%_60%]', cls: 'col-span-2 md:col-span-1' },
            { src: '/img/ocean.jpg', alt: h.road.photos[1], pos: 'object-[50%_65%]', cls: '' },
            { src: '/img/bridge.jpg', alt: h.road.photos[2], pos: 'object-[50%_45%]', cls: '' },
          ].map((ph) => (
            <figure key={ph.src} className={ph.cls}>
              <img src={ph.src} alt={ph.alt} loading="lazy" className={`w-full h-[320px] md:h-[460px] object-cover rounded-2xl ${ph.pos}`} />
              <figcaption className="mt-2 text-[14px] text-slate">{ph.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap pt-28" aria-labelledby="how-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 id="how-title" className="h-section text-[40px] md:text-[52px] text-navy">{h.how.title}</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-slate max-w-xl">{h.how.body}</p>
          </div>
          <ol className="flex flex-col">
            {h.how.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[48px_1fr] gap-4 py-6 border-t border-rule last:border-b">
                <span className="h-display text-[28px] text-brass-ink">{i + 1}</span>
                <span>
                  <span className="block h-section text-[22px] text-navy">{s.title}</span>
                  <span className="block mt-1.5 text-[16px] leading-relaxed text-slate">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap pt-28" aria-labelledby="lang-title">
        <div className="rounded-3xl bg-white border border-rule overflow-hidden grid md:grid-cols-[1.4fr_1fr] items-stretch">
          <div className="p-8 md:p-12 flex flex-col justify-center gap-5">
            <p className="h-display text-[64px] md:text-[88px] text-navy leading-none" aria-hidden="true">EN<span className="text-brass">/</span>ES</p>
            <h2 id="lang-title" className="h-section text-[30px] md:text-[36px] text-navy">{h.bilingual.title}</h2>
            <p className="text-[18px] leading-relaxed text-slate max-w-xl">{h.bilingual.body}</p>
          </div>
          <img src="/img/wedding.jpg" alt={lang === 'es' ? 'Kitron y su esposa el día de su boda' : 'Kitron and his wife on their wedding day'} loading="lazy" className="w-full h-[360px] md:h-full object-cover object-[50%_35%]" />
        </div>
      </section>

      <section className="wrap pt-28" aria-labelledby="builder-title">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 id="builder-title" className="h-section text-[40px] md:text-[52px] text-navy">{h.builder.title}</h2>
            <p className="mt-4 text-[18px] leading-relaxed text-slate">{h.builder.body}</p>
          </div>
          <Link href={`${href(lang, 'projects')}#appointment-prep`} className="font-semibold text-[16px] text-navy underline decoration-brass decoration-2 underline-offset-4">{h.builder.cta}</Link>
        </div>
        <RunMyDay lang={lang} compact />
      </section>

      <section className="wrap pt-28" aria-labelledby="talk-title">
        <div className="overflow-hidden rounded-3xl bg-navy text-white grid md:grid-cols-[1.2fr_1fr]">
          <div className="px-8 py-14 md:px-14 md:py-20 flex flex-col justify-end gap-8">
            <div>
              <h2 id="talk-title" className="h-display text-[52px] md:text-[80px]">{h.contact.title}</h2>
              <p className="mt-4 text-[18px] text-mist max-w-md">{h.contact.body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={BOOKING} className="bg-brass text-navy font-semibold text-[16px] px-6 py-3.5 rounded-xl hover:bg-[#ECBA5E]">{t.common.book}</a>
              <a href={`mailto:${EMAIL}`} className="border border-white/40 text-white font-medium text-[16px] px-6 py-3.5 rounded-xl hover:border-white">{EMAIL}</a>
            </div>
          </div>
          <img src="/img/suit-golden.jpg" alt={lang === 'es' ? 'Kitron de traje al atardecer' : 'Kitron in a suit at golden hour'} loading="lazy" className="w-full h-[380px] md:h-full object-cover object-[50%_62%]" />
        </div>
      </section>
    </>
  );
}
