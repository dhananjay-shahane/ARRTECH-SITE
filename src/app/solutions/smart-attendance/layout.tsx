import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Smart Attendance Management',
  description: 'Biometric, RFID, and mobile-based attendance with shift management, leave integration, and payroll export.',
  path: '/solutions/smart-attendance',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
