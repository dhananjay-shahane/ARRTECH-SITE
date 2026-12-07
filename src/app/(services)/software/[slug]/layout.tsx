import type { Metadata } from 'next';
import { PROJECTS } from '@/constants/projects';
import { SERVICES } from '@/constants/services';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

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
      image: service.heroImage,
    });
  }

  if (project) {
    return createPageMetadata({
      title: project.title,
      description: project.description,
      path: `/software/${project.slug}`,
      image: project.image,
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

export default async function SoftwareServiceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  const project = PROJECTS.find((item) => item.slug === slug);
  const displayName =
    service?.title ||
    project?.title ||
    slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: project ? 'Projects' : 'Software & Services', path: project ? '/projects' : '/software/software-saas-development' },
    { name: displayName, path: `/software/${slug}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': project ? 'SoftwareApplication' : 'Service',
    name: displayName,
    description: service?.shortDesc || project?.description,
    url: `${SITE_URL}/software/${slug}`,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(project
      ? {
          applicationCategory: project.category,
          operatingSystem: 'Web, Android, iOS',
        }
      : {
          areaServed: 'India',
        }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {children}
    </>
  );
}
