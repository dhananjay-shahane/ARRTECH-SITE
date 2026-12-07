import type { Metadata } from 'next';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Leadership & Engineering Team',
  description:
    'Meet the strategic leaders, software architects, AI engineers, and product designers driving enterprise innovation at ARRTECH APPS AND DATA SOLUTIONS.',
  path: '/team',
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Our Team', path: '/team' },
]);

export default function TeamLayout({ children }: { children: React.ReactNode }) {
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
