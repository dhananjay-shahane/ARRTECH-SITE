import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Driving Test Track & RTO Software',
  description: 'Fully automated driving test tracks with Sarathi-integrated software for transparent, tamper-proof license testing.',
  path: '/solutions/rto-software',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
