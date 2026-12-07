import type { Metadata } from 'next';
import { PROJECTS } from '@/constants/projects';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  title: 'Projects & Case Studies',
  description:
    'Explore our portfolio of custom web applications, mobile apps, enterprise SaaS products, and digital transformation case studies by ARRTECH.',
  path: '/projects',
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
]);

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'ARRTECH Projects & Case Studies',
  url: `${SITE_URL}/projects`,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}/software/${project.slug}`,
    })),
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      {children}
    </>
  );
}
