import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Biometric Authentication Systems',
  description: 'Secure, fast, and accurate identity verification using fingerprint, iris, and face recognition technology',
  path: '/solutions/biometric-authentication',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
