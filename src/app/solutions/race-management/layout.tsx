import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Race Report & Time Management',
  description: 'RFID chip timing for marathons, cycling, and multi-sport events. Real-time results, live leaderboards, and automated certificates.',
  path: '/solutions/race-management',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
