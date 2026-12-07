import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Power Supply Solutions',
  description: 'Industrial SMPS, DIN rail power supplies, and UPS systems. Reliable power for automation, access control, and IoT infrastructure.',
  path: '/solutions/power-supply',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
