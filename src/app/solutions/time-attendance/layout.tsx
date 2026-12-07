import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Time & Attendance Tracking',
  description: 'Automate workforce time tracking with biometric precision. Eliminate buddy punching, streamline payroll, and gain real-time visibility across all locations.',
  path: '/solutions/time-attendance',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
