import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Governance Card Solutions',
  description: 'Secure identity cards for government programs—national ARRTECH, driving licenses, health cards, and more.',
  path: '/solutions/governance-cards',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
