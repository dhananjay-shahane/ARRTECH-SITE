import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Biometric Kiosk Systems',
  description: 'Self-service kiosks for biometric enrollment, identity verification, and document capture. Aadhaar, eKYC, and immigration ready.',
  path: '/solutions/biometric-kiosks',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
