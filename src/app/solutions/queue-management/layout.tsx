import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Queue Management Systems',
  description: 'Complete queue management with token dispensers, counter displays, voice calling, and analytics dashboard.',
  path: '/solutions/queue-management',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
