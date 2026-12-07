import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Turnstiles & Speed Gates',
  description: 'Control pedestrian access with turnstiles, flap barriers, and speed gates. From industrial sites to luxury lobbies, choose the right solution.',
  path: '/solutions/turnstiles',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
