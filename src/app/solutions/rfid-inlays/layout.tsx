import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Inlay Solutions',
  description: 'Expertly designed, manufactured, and encoded RFID inlays for UHF, HF, NFC, and Dual frequency applications',
  path: '/solutions/rfid-inlays',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
