import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Access Management Software',
  description: 'Unified platform to manage physical access across locations with role-based policies, real-time monitoring, and compliance automation.',
  path: '/solutions/access-software',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
