import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Under Vehicle Surveillance (UVSS)',
  description: 'Automated undercarriage scanning for high-security installations. AI-powered threat detection with ANPR integration.',
  path: '/solutions/uvss',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
