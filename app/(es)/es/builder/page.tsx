import type { Metadata } from 'next';
import BuilderPage from '@/components/pages/BuilderPage';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('es', 'builder');

export default function Page() {
  return <BuilderPage lang="es" />;
}
