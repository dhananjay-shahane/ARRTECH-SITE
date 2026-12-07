import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Hot Stamping Foils',
  description: 'Explore Hot Stamping Foils engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/hot-stamping',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
