import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Card Solutions',
  description: 'Pre-printed or blank RFID cards in LF, HF, and UHF frequencies. Custom encoding, printing, and chip selection for any application.',
  path: '/solutions/rfid-cards',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
