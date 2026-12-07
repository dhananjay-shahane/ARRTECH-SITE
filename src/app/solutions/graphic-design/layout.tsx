import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Graphic Design & UI/UX',
  description: 'From brand identity to user interfaces—design that communicates, engages, and converts.',
  path: '/solutions/graphic-design',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
