import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Card Printing Solutions',
  description: 'Desktop and industrial card printers for ID badges, membership cards, and smart cards. DTC and retransfer technologies from Zebra, Entrust, and Magicard.',
  path: '/solutions/card-printing',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
