import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'ANPR Camera Systems',
  description: 'Automatic Number Plate Recognition cameras for parking, tolling, and enforcement. AI-powered with 99%+ accuracy.',
  path: '/solutions/anpr',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
