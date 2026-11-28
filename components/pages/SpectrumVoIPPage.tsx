import { BOOKING, dict, PHONE_DISPLAY, PHONE_TEL, type Lang } from '@/lib/content';

const bubble = 'rounded-[2rem_2rem_2rem_0]';

export default function SpectrumVoIPPage({ lang }: { lang: Lang }) {
  const s = dict[lang].sv;
  return (
    <div className="sv bg-white font-[family-name:var(--font-sv-body)] text-black">
      <section className="bg-[linear-gradient(180deg,#e7f2ff_0%,#ffffff_100%)]">
        <div className="wrap py-16 md:py-24 grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
          <h1 className="font-[family-name:var(--font-sv-head)] font-medium text-[44px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-sv-navy">
            {s.title}
            <span className="block font-[family-name:var(--font-sv-accent)] italic font-normal text-sv-sky">{s.accent}</span>
          </h1>
          <p className="mt-6 text-[20px] md:text-[24px] leading-snug text-sv-navy max-w-2xl">{s.intro}</p>
          <a href={BOOKING} className={`inline-block mt-9 bg-sv-orange hover:bg-sv-orange-hover text-white font-medium text-[17px] px-7 py-4 ${bubble}`}>{s.cta}</a>
          </div>
          <figure>
            <img src="/img/team.jpg" alt={s.teamAlt} className="w-full object-cover rounded-[2rem_2rem_0_2rem]" />
            <figcaption className="mt-3 text-[14px] text-[#616161]">{s.teamCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap pt-20" aria-labelledby="suite">
        <h2 id="suite" className="font-[family-name:var(--font-sv-head)] font-medium text-[34px] md:text-[48px] tracking-[-0.02em] text-sv-navy">{s.suiteTitle}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.suite.map((x) => (
            <li key={x.name} className="border border-sv-soft rounded-[1.5rem] p-6">
              <h3 className="font-[family-name:var(--font-sv-head)] font-medium text-[20px] text-sv-navy">{x.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#424242]">{x.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-20 flex flex-col gap-14">
        <div aria-labelledby="who">
          <h2 id="who" className="font-[family-name:var(--font-sv-head)] font-medium text-[30px] md:text-[36px] text-sv-navy">{s.whoTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {s.who.map((w) => (
              <li key={w} className="bg-sv-pale rounded-xl px-5 py-4 text-[17px] text-sv-navy">{w}</li>
            ))}
          </ul>
        </div>
        <div aria-labelledby="how">
          <h2 id="how" className="font-[family-name:var(--font-sv-head)] font-medium text-[30px] md:text-[36px] text-sv-navy">{s.howTitle}</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {s.how.map((h, i) => (
              <li key={h.title} className="border border-sv-soft rounded-2xl p-5">
                <span className="flex w-8 h-8 rounded-full bg-sv-navy text-white items-center justify-center text-[14px] font-semibold" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 font-[family-name:var(--font-sv-head)] font-medium text-[18px] text-sv-navy">{h.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-[#424242]">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap pt-20" aria-labelledby="deck">
        <h2 id="deck" className="font-[family-name:var(--font-sv-head)] font-medium text-[34px] md:text-[48px] tracking-[-0.02em] text-sv-navy">{s.deckTitle}</h2>
        <p className="mt-3 mb-8 text-[18px] text-sv-navy">{s.deckIntro}</p>
        <div className="rounded-[2rem] border border-sv-soft overflow-hidden bg-white">
          <iframe src="/deck/" title={s.deckTitle} loading="lazy" className="block w-full aspect-[16/9] min-h-[260px]" allow="fullscreen" />
        </div>
        <a href="/deck/" target="_blank" rel="noopener" className="inline-block mt-4 text-[16px] font-medium text-sv-link hover:underline">{s.deckOpen}</a>
      </section>

      <section className="wrap pt-20" aria-labelledby="sv-contact">
        <div className={`bg-sv-pale rounded-[2rem_2rem_0_2rem] p-8 md:p-14 flex flex-wrap items-center justify-between gap-8`}>
          <div className="max-w-xl">
            <h2 id="sv-contact" className="font-[family-name:var(--font-sv-head)] font-medium text-[32px] md:text-[44px] leading-tight tracking-[-0.02em] text-sv-navy">{s.contactTitle}</h2>
            <p className="mt-3 text-[18px] text-sv-navy">{s.contactBody}</p>
            <p className="mt-4 text-[18px] text-sv-navy">
              {s.sales} <a href={`tel:${PHONE_TEL}`} className="text-sv-link hover:underline">{PHONE_DISPLAY}</a>
            </p>
          </div>
          <a href={BOOKING} className={`bg-sv-navy hover:bg-[#0d2530] text-white font-medium text-[17px] px-7 py-4 ${bubble}`}>{s.cta}</a>
        </div>
        <p className="mt-6 text-[13px] text-[#616161]">{s.disclaimer}</p>
      </section>
    </div>
  );
}
