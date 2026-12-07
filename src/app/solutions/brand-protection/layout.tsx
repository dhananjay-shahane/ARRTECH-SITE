import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Brand Protection Seals',
  description: 'Explore Brand Protection Seals engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/brand-protection',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
