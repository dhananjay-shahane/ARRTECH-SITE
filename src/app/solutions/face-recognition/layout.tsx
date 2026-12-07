import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Face Recognition Terminals',
  description: 'Touchless, hygienic, and lightning-fast identity verification for modern access control and time attendance',
  path: '/solutions/face-recognition',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
