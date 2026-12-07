import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID & Smart Card Solutions',
  description: 'Enterprise-grade contactless credentials that unify physical access, logical security, and workforce management into a single secure card',
  path: '/solutions/rfid-smart-card',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
