import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Visitor Management System (VMS)',
  description: 'Digital visitor registration with pre-booking, self-service kiosks, and real-time host notifications. Replace paper logbooks with enterprise VMS.',
  path: '/solutions/vms-software',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
