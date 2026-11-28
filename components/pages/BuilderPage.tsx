import { dict, type Lang } from '@/lib/content';
import RunMyDay from '../RunMyDay';

export default function BuilderPage({ lang }: { lang: Lang }) {
  const b = dict[lang].builderPage;
  return (
    <>
      <section className="wrap pt-16 md:pt-24">
        <h1 className="h-display text-[48px] md:text-[80px] text-navy max-w-4xl">{b.title}</h1>
        <p className="mt-6 text-[19px] leading-relaxed text-slate max-w-2xl">{b.intro}</p>
      </section>

      <section className="wrap pt-14">
        <RunMyDay lang={lang} />
      </section>

      <section className="wrap pt-24" aria-labelledby="parts">
        <h2 id="parts" className="h-section text-[36px] md:text-[44px] text-navy">{b.partsTitle}</h2>
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {b.parts.map((p) => (
            <div key={p.title} className="py-7 border-t border-rule">
              <h3 className="h-section text-[24px] text-navy">{p.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-slate">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-20 grid gap-12 lg:grid-cols-2">
        <div aria-labelledby="built">
          <h2 id="built" className="h-section text-[30px] text-navy">{b.builtTitle}</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {b.built.map((x) => (
              <li key={x} className="bg-navy text-white rounded-xl px-5 py-4 text-[17px]">{x}</li>
            ))}
          </ul>
        </div>
        <div aria-labelledby="earlier">
          <h2 id="earlier" className="h-section text-[30px] text-navy">{b.earlierTitle}</h2>
          <div className="mt-6 bg-white border border-rule rounded-2xl p-7">
            <h3 className="h-section text-[24px] text-navy">{b.earlier.name}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-slate">{b.earlier.body}</p>
          </div>
        </div>
      </section>
    </>
  );
}
