import { dict, EMAIL, LINKEDIN, type Lang } from '@/lib/content';

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="mt-28 border-t border-rule">
      <div className="wrap py-10 flex flex-wrap items-center justify-between gap-4 text-[14px] text-slate">
        <p>© 2026 Kitron Ferrier, {t.footer.rights}</p>
        <div className="flex gap-6">
          <a href={LINKEDIN} className="hover:text-navy">LinkedIn</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-navy">{EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}
