import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'RFID Encoding Services',
  description: 'Explore RFID Encoding Services engineered by ARRTECH APPS AND DATA SOLUTIONS for scalable enterprise automation, security, and performance.',
  path: '/solutions/rfid-encoding',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
