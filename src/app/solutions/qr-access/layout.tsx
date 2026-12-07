import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'QR Code Access Control',
  description: 'Paperless, contactless, cardless. Enable instant access with QR codes on smartphones, printed passes, or digital tickets.',
  path: '/solutions/qr-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
