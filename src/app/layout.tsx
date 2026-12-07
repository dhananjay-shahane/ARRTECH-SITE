import type { Metadata, Viewport } from 'next';
import { Inter, Nunito_Sans } from 'next/font/google';
import '@/styles/globals.css';
import {
  ConditionalNavbar,
  ConditionalFooter,
  ConditionalWhatsApp,
} from '@/components/layout/ConditionalLayoutElements';
import { ElevenLabsWidget } from '@/components/layout/ElevenLabsWidget';
import { DynamicTitle } from '@/components/layout/DynamicTitle';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LOGO_PATH,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from '@/lib/site-config';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-nunito-sans',
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_SHORT_NAME} | Custom Enterprise Software, AI & Cloud India`,
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  description:
    'ARRTECH delivers custom enterprise software, AI/LLM platforms, web and mobile apps, cloud infrastructure, and e-governance solutions from Navi Mumbai, India.',
  keywords: [
    'ARRTECH',
    'ARRTECH APPS AND DATA SOLUTIONS',
    'enterprise software development India',
    'custom software company Navi Mumbai',
    'AI and LLM solutions India',
    'Next.js web development',
    'Flutter mobile app development',
    'cloud infrastructure DevOps',
    'e-governance solutions India',
    'SaaS platform development',
    'RFID and biometric solutions',
    'ERP CRM development India',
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
    title: SITE_SHORT_NAME,
    statusBarStyle: 'default',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: `${SITE_SHORT_NAME} | Custom Enterprise Software, AI & Cloud India`,
    description:
      'Custom enterprise software, AI/LLM platforms, web & mobile apps, and scalable cloud solutions built in India.',
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Custom Enterprise Software & Cloud Platforms`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_SHORT_NAME} | Custom Enterprise Software, AI & Cloud India`,
    description:
      'Custom enterprise software, AI/LLM workflows, web & mobile apps, and cloud solutions in India.',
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
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: SITE_SHORT_NAME,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}${LOGO_PATH}`,
  },
  image: `${SITE_URL}${OG_IMAGE_PATH}`,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '412, Kamdhenu Commerz, Sector 13, Kharghar',
    addressLocality: 'Navi Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '410210',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'State', name: 'Maharashtra' },
    { '@type': 'Country', name: 'India' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '19:00',
    },
  ],
  knowsAbout: [
    'Custom Enterprise Software Development',
    'AI & LLM Engineering',
    'Cloud Infrastructure & DevOps',
    'Web & Mobile App Development (Next.js, React, Flutter)',
    'E-Governance Software & Digital Identity Systems',
    'SaaS Architecture & ERP/CRM Platforms',
  ],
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
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: SITE_SHORT_NAME,
  url: SITE_URL,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${nunitoSans.variable}`} suppressHydrationWarning>
      <head>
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
        <ConditionalWhatsApp />
        <ElevenLabsWidget />
      </body>
    </html>
  );
}
