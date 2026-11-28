import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/inter-tight';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource-variable/stack-sans-headline';
import '@/app/globals.css';
import type { Lang } from '@/lib/content';
import { dict } from '@/lib/content';
import Nav from './Nav';
import Footer from './Footer';

export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = dict[lang];
  return (
    <html lang={lang}>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-brass text-navy px-4 py-2 rounded-md font-semibold">
          {t.nav.skip}
        </a>
        <Nav lang={lang} />
        <main id="main" className="flex-1">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
