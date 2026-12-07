import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Automated Driving Test Tracks',
  description: 'Sensor-based automated driving test infrastructure for RTOs. Transparent, tamper-proof evaluation with real-time scoring.',
  path: '/solutions/automated-test-tracks',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
