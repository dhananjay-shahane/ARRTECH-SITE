import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'DL & RC Issuance Systems',
  description: 'End-to-end card production systems for Driving Licenses and Registration Certificates with Sarathi integration.',
  path: '/solutions/dl-rc-issuance',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
