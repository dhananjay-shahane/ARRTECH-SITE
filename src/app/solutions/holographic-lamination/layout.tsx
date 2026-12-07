import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Holographic Lamination',
  description: 'Add an extra layer of security and authenticity to your ID cards. Holographic overlaminates prevent counterfeiting and extend card life.',
  path: '/solutions/holographic-lamination',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
