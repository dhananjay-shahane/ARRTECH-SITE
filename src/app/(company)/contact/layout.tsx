import type { Metadata } from 'next';
import { CONTACT_FAQS } from '@/constants/contact-faqs';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us',
  description:
    'Contact ARRTECH in Navi Mumbai for custom software, AI/LLM platforms, cloud infrastructure, or security consultations at info@arrtech.in.',
  path: '/contact',
});

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CONTACT_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Contact Us', path: '/contact' },
]);

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact ARRTECH APPS AND DATA SOLUTIONS',
  url: `${SITE_URL}/contact`,
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
