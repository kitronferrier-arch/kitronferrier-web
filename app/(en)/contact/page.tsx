import type { Metadata } from 'next';
import ContactPage from '@/components/pages/ContactPage';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('en', 'contact');

export default function Page() {
  return <ContactPage lang="en" />;
}
