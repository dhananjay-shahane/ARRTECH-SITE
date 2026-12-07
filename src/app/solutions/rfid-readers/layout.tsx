import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Reader Systems',
  description: 'Desktop, wall-mount, fixed, and handheld readers for LF, HF, and UHF frequencies. Compatible with all major access control systems.',
  path: '/solutions/rfid-readers',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
