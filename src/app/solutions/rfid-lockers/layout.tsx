import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Locker Systems',
  description: 'Smart locker solutions for workplaces, gyms, campuses, and facilities. Keyless access with RFID, mobile, or biometric credentials.',
  path: '/solutions/rfid-lockers',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
