import type { Metadata } from 'next';
import ExperiencePage from '@/components/pages/ExperiencePage';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('es', 'experience');

export default function Page() {
  return <ExperiencePage lang="es" />;
}
