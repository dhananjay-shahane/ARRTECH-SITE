import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Projects & Case Studies',
  description:
    'Explore our portfolio of custom web applications, mobile apps, enterprise SaaS products, and digital transformation case studies by ARRTECH.',
  path: '/projects',
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
