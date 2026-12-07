import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Scratch-off Labels',
  description: 'Explore Scratch-off Labels engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/scratch-off',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
