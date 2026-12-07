import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Parking Access Systems',
  description: 'Complete parking management with entry/exit automation, payment integration, and real-time occupancy tracking.',
  path: '/solutions/parking-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
