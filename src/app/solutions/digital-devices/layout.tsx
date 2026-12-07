import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Multi-Function Digital Devices',
  description: 'Integrated terminals combining biometrics, payments, and data capture. Android-based with cellular connectivity.',
  path: '/solutions/digital-devices',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
