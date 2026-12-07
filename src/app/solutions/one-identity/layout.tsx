import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'One Identity Platform',
  description: 'Federated identity management linking multiple credentials to a single, verified citizen profile for seamless service delivery.',
  path: '/solutions/one-identity',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
