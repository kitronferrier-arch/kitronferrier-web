import type { Metadata } from 'next';
import ProjectsPage from '@/components/pages/ProjectsPage';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('en', 'projects');

export default function Page() {
  return <ProjectsPage lang="en" />;
}
