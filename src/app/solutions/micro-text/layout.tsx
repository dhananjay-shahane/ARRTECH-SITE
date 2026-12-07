import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Micro-text Security',
  description: 'Explore Micro-text Security engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/micro-text',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
