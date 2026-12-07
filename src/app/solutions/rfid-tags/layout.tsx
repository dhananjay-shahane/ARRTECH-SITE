import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Tag Solutions',
  description: 'ISO, SGS, CE Certified RFID tags with 15+ years of design and OEM experience. Free samples available.',
  path: '/solutions/rfid-tags',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
