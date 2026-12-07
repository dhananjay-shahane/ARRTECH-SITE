import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Gate Automation Systems',
  description: 'Explore Gate Automation Systems engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/gate-automation',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
