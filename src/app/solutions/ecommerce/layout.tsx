import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'E-Commerce Development',
  description: 'Custom online stores with seamless checkout, inventory management, and multi-channel selling capabilities.',
  path: '/solutions/ecommerce',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
