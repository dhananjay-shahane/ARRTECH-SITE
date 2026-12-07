import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Library Access Management System',
  description: 'RFID-powered library automation for self-checkout, inventory management, and patron access control across academic, public, and corporate libraries.',
  path: '/solutions/library-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
