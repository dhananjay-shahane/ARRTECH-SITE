import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Dot Matrix Holograms',
  description: 'Explore Dot Matrix Holograms engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/dot-matrix',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
