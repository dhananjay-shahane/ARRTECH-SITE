import type { Metadata } from 'next';
import { OG_IMAGE_PATH, SITE_NAME } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Enterprise Identity, IoT & Automation Solutions',
  description:
    'Explore smart identity, biometric authentication, RFID tracking, robotics, and enterprise automation systems engineered by ARRTECH APPS AND DATA SOLUTIONS.',
  openGraph: {
    title: `Enterprise Identity, IoT & Automation Solutions | ${SITE_NAME}`,
    description:
      'Smart identity, biometric authentication, RFID tracking, robotics, and enterprise software solutions across India.',
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Enterprise Solutions`,
      },
    ],
  },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
