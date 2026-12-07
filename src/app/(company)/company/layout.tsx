import type { Metadata } from 'next';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About ARRTECH',
  description:
    'Learn about ARRTECH APPS AND DATA SOLUTIONS—our engineering philosophy, AI and cloud capabilities, enterprise software delivery, and mission across India.',
  path: '/company',
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'About ARRTECH', path: '/company' },
]);

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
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
