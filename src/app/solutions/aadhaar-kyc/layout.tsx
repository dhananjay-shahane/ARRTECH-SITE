import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Aadhaar eKYC Solutions',
  description: "Instant identity verification using India's Aadhaar infrastructure for paperless, consent-based customer onboarding.",
  path: '/solutions/aadhaar-kyc',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
