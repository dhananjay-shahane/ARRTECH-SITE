import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Township Management System (TMS)',
  description: 'Complete residential community platform for gated societies. Manage residents, vehicles, billing, and security from one dashboard.',
  path: '/solutions/tms',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
