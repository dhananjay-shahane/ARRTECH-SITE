import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Bar Council ID Solutions',
  description: 'Smart ID cards for advocates with RFID/NFC, holographic security, and centralized verification for Bar Councils of India.',
  path: '/solutions/bar-council',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
