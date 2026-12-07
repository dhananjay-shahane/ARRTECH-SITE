import type { Metadata } from 'next';
import { OG_IMAGE_PATH, SITE_NAME, SITE_SHORT_NAME, SITE_URL } from './site-config';

interface CreatePageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE_PATH,
  keywords,
  noIndex = false,
}: CreatePageMetadataInput): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const socialTitle = `${title} | ${SITE_SHORT_NAME}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const normalized =
        item.path === '/' ? '' : item.path.startsWith('/') ? item.path : `/${item.path}`;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${normalized}`,
      };
    }),
  };
}
