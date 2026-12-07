import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'NFC Card Solutions',
  description: 'Tap-enabled cards for digital business cards, smart posters, product authentication, and contactless interactions with any smartphone.',
  path: '/solutions/nfc-cards',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
