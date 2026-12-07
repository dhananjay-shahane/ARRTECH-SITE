import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Pharmaceutical Labels',
  description: 'Explore Pharmaceutical Labels engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/pharma-labels',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
