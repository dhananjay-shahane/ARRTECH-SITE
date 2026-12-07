import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'UV Invisible Ink Printing',
  description: 'Explore UV Invisible Ink Printing engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/uv-printing',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
