import Link from 'next/link';
import { dict, href, RESUME, type Lang } from '@/lib/content';

export default function ExperiencePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const x = t.experience;
  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap pt-16 md:pt-24">
          <div className="max-w-3xl">
            <h1 className="h-display text-[52px] md:text-[80px]">{x.title}</h1>
            <p className="mt-5 text-[19px] leading-relaxed text-mist">{x.intro}</p>
            <a href={RESUME} className="inline-block mt-8 bg-brass text-navy font-semibold text-[16px] px-6 py-3.5 rounded-xl hover:bg-[#ECBA5E]">{t.common.downloadResume}</a>
          </div>
          <img src="/img/seattle.jpg" alt={lang === 'es' ? 'Kitron frente al horizonte de Seattle' : 'Kitron in front of the Seattle skyline'} className="mt-12 w-full h-[320px] md:h-[600px] object-cover object-[50%_45%] rounded-t-3xl" />
        </div>
      </section>

      <section className="wrap pt-20" aria-labelledby="work">
        <h2 id="work" className="h-section text-[32px] text-navy">{x.rolesTitle}</h2>
        <ol className="mt-8 relative border-l-2 border-rule ml-2">
          {x.roles.map((r) => (
            <li key={r.org} className="relative pl-8 md:pl-12 pb-14 last:pb-0">
              <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-brass border-4 border-paper" aria-hidden="true" />
              <p className="text-[15px] text-slate">{r.dates}</p>
              <h3 className="mt-1 h-section text-[28px] md:text-[34px] text-navy">{r.role}</h3>
              <p className="mt-1 text-[17px] font-semibold text-ink">{r.org}<span className="font-normal text-slate">, {r.place}</span></p>
              <ul className="mt-5 flex flex-col gap-3 max-w-3xl">
                {r.points.map((p) => (
                  <li key={p} className="grid grid-cols-[14px_1fr] gap-3 text-[17px] leading-relaxed text-slate">
                    <span className="mt-[11px] h-[2px] w-[10px] bg-brass" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pt-24 grid gap-14 lg:grid-cols-2">
        <div aria-labelledby="projects">
          <h2 id="projects" className="h-section text-[32px] text-navy">{x.projectsTitle}</h2>
          <ul className="mt-6 flex flex-col">
            {x.projects.map((p) => (
              <li key={p.name} className="py-6 border-t border-rule">
                <h3 className="h-section text-[22px] text-navy">{p.name}</h3>
                {p.when && <p className="text-[14px] text-slate mt-1">{p.when}</p>}
                <p className="mt-2 text-[16px] leading-relaxed text-slate">{p.body}</p>
                {p.link && (
                  <Link href={href(lang, p.link)} className="inline-block mt-3 font-semibold text-[15px] text-navy underline decoration-brass decoration-2 underline-offset-4">
                    {t.home.builder.cta}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div aria-labelledby="education">
          <h2 id="education" className="h-section text-[32px] text-navy">{x.educationTitle}</h2>
          <ul className="mt-6 flex flex-col">
            {x.education.map((e) => (
              <li key={e.name} className="py-6 border-t border-rule">
                <h3 className="h-section text-[22px] text-navy">{e.name}</h3>
                {e.when && <p className="text-[14px] text-slate mt-1">{e.when}</p>}
                {e.body && <p className="mt-2 text-[16px] leading-relaxed text-slate">{e.body}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pt-24" aria-labelledby="skills">
        <h2 id="skills" className="h-section text-[32px] text-navy">{x.skillsTitle}</h2>
        <dl className="mt-6 grid gap-6 md:grid-cols-3">
          {x.skills.map((s) => (
            <div key={s.group} className="bg-white border border-rule rounded-2xl p-6">
              <dt className="h-section text-[20px] text-navy">{s.group}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-slate">{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
