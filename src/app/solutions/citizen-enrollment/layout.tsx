import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Citizen Enrollment Systems',
  description: 'End-to-end platforms for citizen registration, biometric capture, and identity card issuance at population scale.',
  path: '/solutions/citizen-enrollment',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
