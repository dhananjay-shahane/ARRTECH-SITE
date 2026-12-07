import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us',
  description:
    'Connect with ARRTECH APPS AND DATA SOLUTIONS for enterprise software, AI/LLM platforms, cloud infrastructure, or security consultations at info@arrtech.in.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
