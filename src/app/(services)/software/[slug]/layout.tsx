import type { Metadata } from 'next';
import { PROJECTS } from '@/constants/projects';
import { SERVICES } from '@/constants/services';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  const project = PROJECTS.find((item) => item.slug === slug);

  if (service) {
    return createPageMetadata({
      title: service.title,
      description: service.shortDesc,
      path: `/software/${service.slug}`,
    });
  }

  if (project) {
    return createPageMetadata({
      title: project.title,
      description: project.description,
      path: `/software/${project.slug}`,
    });
  }

  const fallbackTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return createPageMetadata({
    title: fallbackTitle,
    description: `Explore enterprise ${fallbackTitle} platforms and custom engineering services from ARRTECH APPS AND DATA SOLUTIONS.`,
    path: `/software/${slug}`,
  });
}

export default function SoftwareServiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
