import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Visitor Vehicle Management',
  description: 'Automated visitor vehicle registration, host notification, and gate access with full audit trails.',
  path: '/solutions/visitor-vehicle',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
