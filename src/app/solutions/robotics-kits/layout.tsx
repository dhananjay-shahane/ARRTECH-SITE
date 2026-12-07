import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Robotics Parts & Dev Kits',
  description: 'Complete robotics development kits for education, prototyping, and industrial automation. Motors, sensors, controllers, and mechanical components.',
  path: '/solutions/robotics-kits',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
