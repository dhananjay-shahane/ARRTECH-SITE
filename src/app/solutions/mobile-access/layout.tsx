import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Mobile-Based Access Control',
  description: 'Replace physical cards with smartphone credentials. Employees unlock doors using BLE, NFC, or QR—with instant provisioning and revocation from the cloud.',
  path: '/solutions/mobile-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
