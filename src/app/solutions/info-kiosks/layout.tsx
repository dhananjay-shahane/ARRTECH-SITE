import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Information Kiosk Systems',
  description: 'Interactive touchscreen kiosks for wayfinding, self-service, and digital signage. Custom hardware and software solutions.',
  path: '/solutions/info-kiosks',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
