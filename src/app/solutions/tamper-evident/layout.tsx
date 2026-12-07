import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Tamper Evident Seals',
  description: 'Explore Tamper Evident Seals engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/tamper-evident',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
