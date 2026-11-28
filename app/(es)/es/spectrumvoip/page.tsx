import type { Metadata } from 'next';
import SpectrumVoIPPage from '@/components/pages/SpectrumVoIPPage';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('es', 'spectrumvoip');

export default function Page() {
  return <SpectrumVoIPPage lang="es" />;
}
