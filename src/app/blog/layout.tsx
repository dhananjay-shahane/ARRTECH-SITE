import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Blog & Engineering Insights',
  description:
    'Read technical deep dives on enterprise AI, Next.js web architecture, cloud scaling, fintech security, and cross-platform mobile development.',
  path: '/blog',
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
