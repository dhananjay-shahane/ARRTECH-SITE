import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Canteen Management System',
  description: 'RFID-based cafeteria automation with prepaid wallets, payroll deduction, and consumption analytics for corporate and institutional campuses.',
  path: '/solutions/canteen-management',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
