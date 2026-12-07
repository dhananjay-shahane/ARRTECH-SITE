import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Intrusion Detection & Monitoring',
  description: 'Detect unauthorized entry with motion sensors, beam barriers, and contact sensors. Instant alerts to security teams with CCTV verification.',
  path: '/solutions/intrusion-monitoring',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
