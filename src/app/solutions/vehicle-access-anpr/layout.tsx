import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Vehicle Access & ANPR Solutions',
  description: 'Explore Vehicle Access & ANPR Solutions engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/vehicle-access-anpr',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
