import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Leadership & Engineering Team',
  description:
    'Meet the strategic leaders, software architects, AI engineers, and product designers driving enterprise innovation at ARRTECH APPS AND DATA SOLUTIONS.',
  path: '/team',
});

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
