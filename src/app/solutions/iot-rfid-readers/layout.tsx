import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'IoT RFID Readers',
  description: 'Embeddable RFID reader modules for OEM integration. LF, HF, NFC, and UHF options with SDK support for custom development.',
  path: '/solutions/iot-rfid-readers',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
