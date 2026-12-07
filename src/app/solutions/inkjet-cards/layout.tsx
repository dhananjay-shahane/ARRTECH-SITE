import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Inkjet Card Printing',
  description: 'Cost-effective, high-speed card printing for bureaus and large organizations. Photo-quality output on specially coated PVC cards.',
  path: '/solutions/inkjet-cards',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
