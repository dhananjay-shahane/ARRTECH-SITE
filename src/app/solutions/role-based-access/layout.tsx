import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Role-Based Access Management',
  description: 'Enforce least-privilege access by defining who can go where, when, and why. Align physical access with your organizational structure and security policies.',
  path: '/solutions/role-based-access',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
