import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'IoT Boom Barriers',
  description: 'Smart boom barriers with RFID, ANPR, and cloud connectivity. Automate vehicle entry, eliminate manual gatekeeping, and monitor access remotely.',
  path: '/solutions/boom-barriers-iot',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
