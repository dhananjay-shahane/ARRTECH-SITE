import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Corporate Governance & Ethics',
  description:
    'Explore ARRTECH APPS AND DATA SOLUTIONS commitment to transparency, regulatory compliance, data privacy, and ethical corporate governance.',
  path: '/governance',
});

export default function GovernanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
