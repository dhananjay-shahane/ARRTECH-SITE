import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Displays & Relay Systems',
  description: 'Industrial displays, relay modules, and interface components for automation, access control, and IoT applications.',
  path: '/solutions/displays-relays',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
