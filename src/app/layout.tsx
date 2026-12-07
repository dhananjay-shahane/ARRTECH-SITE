import type { Metadata } from 'next';
import { Inter, Nunito_Sans } from 'next/font/google';
import '@/styles/globals.css';
import { ConditionalNavbar, ConditionalFooter } from '@/components/layout/ConditionalLayoutElements';
import { ElevenLabsWidget } from '@/components/layout/ElevenLabsWidget';
import { DynamicTitle } from '@/components/layout/DynamicTitle';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LOGO_PATH,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site-config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-nunito-sans',
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Custom Enterprise Software & Cloud Platforms`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'ARRTECH APPS AND DATA SOLUTIONS delivers custom enterprise software, AI/LLM platforms, cloud systems, e-governance solutions, and digital design services across India.',
  keywords: [
    'enterprise software',
    'custom IT services',
    'cloud platforms',
    'AI and LLM solutions',
    'web development',
    'mobile app development',
    'e-commerce development',
    'UI/UX design',
    'SEO services',
    'e-governance solutions',
    'driving test tracks',
    'township management system',
    'visitor management system',
    'ARRTECH APPS AND DATA SOLUTIONS',
    'Navi Mumbai software company',
    'India',
  ],
  authors: [
    { name: 'Rajesh Kumar' },
    { name: 'Dhananjay Shahane' },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  appleWebApp: {
    capable: true,
    title: 'ARRTECH',
    statusBarStyle: 'default',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: `${SITE_NAME} - Custom Enterprise Software & Cloud Platforms`,
    description:
      'Architecting custom software, AI/LLM platforms, and scalable cloud solutions for forward-thinking enterprises across India.',
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Custom Enterprise Software`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - Custom Enterprise Software & Cloud Platforms`,
    description:
      'Architecting custom software, AI/LLM systems, and scalable digital platforms for enterprises across India.',
    images: [OG_IMAGE_PATH],
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
  category: 'Technology',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: 'ARRTECH',
  url: SITE_URL,
  logo: `${SITE_URL}${LOGO_PATH}`,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '412, Kamdhenu Commerz, Sector 13, Kharghar',
    addressLocality: 'Navi Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '410210',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-9372209322',
      email: CONTACT_EMAIL,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'ARRTECH',
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${nunitoSans.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0f172a" />
        <meta name="msapplication-TileColor" content="#0f172a" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-[#0f172a] text-white antialiased font-sans overflow-x-hidden" suppressHydrationWarning>
        <DynamicTitle />
        <ConditionalNavbar />
        <main className="flex-grow">
          {children}
        </main>
        <ConditionalFooter />
        <ElevenLabsWidget />
      </body>
    </html>
  );
}
