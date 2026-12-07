import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'UI/UX Design',
  description: 'Explore UI/UX Design engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/ui-ux',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
