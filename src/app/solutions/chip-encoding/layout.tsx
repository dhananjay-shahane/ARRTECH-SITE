import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Chip Encoding Solutions',
  description: 'Program smart card chips with secure data, access credentials, and cryptographic keys. Contact, contactless, and dual-interface encoding services.',
  path: '/solutions/chip-encoding',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
