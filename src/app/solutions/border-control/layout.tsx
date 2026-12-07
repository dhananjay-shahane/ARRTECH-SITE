import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Border Control Solutions',
  description: 'Comprehensive immigration management systems for airports, seaports, and land borders with biometric verification.',
  path: '/solutions/border-control',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
