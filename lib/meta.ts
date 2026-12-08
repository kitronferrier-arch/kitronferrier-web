import type { Metadata } from 'next';
import { dict, href, type Lang } from './content';

export function pageMeta(lang: Lang, page: string): Metadata {
  const t = dict[lang];
  const names: Record<string, string> = {
    experience: t.nav.experience,
    projects: t.nav.projects,
    spectrumvoip: t.nav.spectrumvoip,
    contact: t.nav.contact,
  };
  const path = page || '/';
  const title = page ? `${names[page]} | Kitron Ferrier` : `Kitron Ferrier | ${t.home.role}`;
  return {
    metadataBase: new URL('https://kitronferrier.com'),
    title,
    description: t.meta.description,
    alternates: {
      canonical: href(lang, path),
      languages: { en: href('en', path), es: href('es', path) },
    },
    openGraph: { title, description: t.meta.description, url: href(lang, path), siteName: 'Kitron Ferrier', type: 'website', images: ['/img/headshot.jpg'] },
    icons: { icon: '/favicon.svg' },
  };
}
