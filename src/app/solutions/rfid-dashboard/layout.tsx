import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Card Management Dashboard',
  description: 'Unified control center for card issuance, tracking, analytics, and lifecycle management across your organization.',
  path: '/solutions/rfid-dashboard',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
