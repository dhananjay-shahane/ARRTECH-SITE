import type { Metadata } from 'next';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Blog & Engineering Insights',
  description:
    'Read technical deep dives on enterprise AI, Next.js web architecture, cloud scaling, fintech security, and cross-platform mobile development.',
  path: '/blog',
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
]);

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
