import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Digital Marketing and Analytics',
  description: 'Drive measurable business growth with integrated digital marketing campaigns and advanced analytics. From paid advertising to social media, we help brands reach.',
  path: '/solutions/digital-marketing',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
