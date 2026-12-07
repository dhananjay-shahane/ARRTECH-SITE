import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Embedded Control Boards',
  description: 'Industrial-grade controller boards for access control, IoT gateways, and automation. ARM-based with wide temperature range.',
  path: '/solutions/embedded-boards',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
