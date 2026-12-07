import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Windshield Access Tags',
  description: 'Hands-free vehicle identification for parking, tolling, and gate access. Long-range UHF tags that work through windshields.',
  path: '/solutions/windshield-tags',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
