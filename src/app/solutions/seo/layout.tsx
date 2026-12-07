import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Search Engine Optimization',
  description: 'Data-driven SEO strategies to increase organic visibility, drive qualified traffic, and grow revenue.',
  path: '/solutions/seo',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
