import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Lift Access Management',
  description: 'Control who goes where in your high-rise. Integrate elevator access with your access control system for seamless vertical security zoning.',
  path: '/solutions/lift-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
