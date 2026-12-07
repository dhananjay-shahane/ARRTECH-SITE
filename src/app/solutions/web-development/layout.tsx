import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Website Development',
  description: 'Explore Website Development engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/web-development',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
