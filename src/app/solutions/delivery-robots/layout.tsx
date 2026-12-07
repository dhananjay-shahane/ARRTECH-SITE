import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Delivery Robot Systems',
  description: 'Autonomous mobile robots for indoor delivery, service, and logistics. LIDAR navigation with fleet management.',
  path: '/solutions/delivery-robots',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
