import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About ARRTECH',
  description:
    'Learn about ARRTECH APPS AND DATA SOLUTIONS—our engineering philosophy, AI and cloud capabilities, enterprise software delivery, and mission across India.',
  path: '/company',
});

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
