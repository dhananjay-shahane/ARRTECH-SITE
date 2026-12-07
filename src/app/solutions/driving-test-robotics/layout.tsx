import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Driving Test Robotics',
  description: 'Sensor-based automated driving test tracks for RTOs. Unbiased evaluation of parallel parking, slope test, and lane discipline.',
  path: '/solutions/driving-test-robotics',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
