import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Card Design Services',
  description: 'Professional ID card design that reflects your brand identity. From corporate badges to secure government ARRTECH, we create print-ready artwork.',
  path: '/solutions/card-design',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
