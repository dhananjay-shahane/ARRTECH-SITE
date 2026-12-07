import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Water & Amusement Park System',
  description: 'RFID wristband-based ticketing, cashless payments, and locker management for theme parks and water parks.',
  path: '/solutions/park-system',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
