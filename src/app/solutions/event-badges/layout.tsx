import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Event Badge Solutions',
  description: 'Smart ticketing solutions that transform event experiences with contactless technology',
  path: '/solutions/event-badges',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
