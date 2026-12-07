import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Track & Trace QR Labels',
  description: 'Explore Track & Trace QR Labels engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/track-trace',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
