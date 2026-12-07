import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Visitors & Contractor Management',
  description: 'Digitize your lobby experience with self-service kiosks, instant host notifications, and complete audit trails for all non-employees entering your facility',
  path: '/solutions/visitor-management',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
