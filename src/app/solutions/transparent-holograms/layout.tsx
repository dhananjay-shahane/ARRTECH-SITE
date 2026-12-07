import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Transparent Holograms',
  description: 'Explore Transparent Holograms engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/transparent-holograms',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
