import type { Metadata } from 'next';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

const SOLUTION_META: Record<string, { title: string; description: string }> = {
  'citizen-identity': {
    title: 'Citizen Identity Solutions',
    description: 'Comprehensive national ID cards, biometric enrollment, and PKI citizen identity platforms.',
  },
  'border-control': {
    title: 'Border Control Systems',
    description: 'Biometric eGates, facial recognition, and automated passenger screening for borders.',
  },
  'biometric-systems': {
    title: 'Biometric Systems',
    description: 'Multi-modal fingerprint, iris, and facial biometric authentication systems with FIDO2 support.',
  },
  'mobile-id': {
    title: 'Mobile ID Solutions',
    description: 'Secure mobile digital IDs, NFC/QR verification, and mobile driver license credentials.',
  },
  'enterprise-access': {
    title: 'Enterprise Access Management',
    description: 'Unified SSO, MFA, and role-based enterprise access control platforms.',
  },
  'payment-systems': {
    title: 'Payment Systems',
    description: 'EMV smart card personalization, NFC contactless transactions, and secure payment platforms.',
  },
  'physical-access': {
    title: 'Physical Access Control',
    description: 'Enterprise smart locks, reader controllers, and centralized facility access management.',
  },
  'logical-access': {
    title: 'Logical Access Control',
    description: 'Zero-trust network access, privileged session recording, and risk-aware digital authentication.',
  },
  'visitor-management': {
    title: 'Visitor Management',
    description: 'Self-service kiosks, badge printing, and host alerts for enterprise visitor management.',
  },
  'time-attendance': {
    title: 'Time & Attendance',
    description: 'Biometric workforce clocking, shift scheduling, and payroll-integrated attendance tracking.',
  },
  'fleet-management': {
    title: 'Fleet Management',
    description: 'Driver authentication, GPS fleet telemetry, and route optimization software.',
  },
  'asset-tracking': {
    title: 'Asset Tracking',
    description: 'Real-time RFID, BLE, and GPS asset tracking for enterprise inventory and equipment.',
  },
  'rfid-solutions': {
    title: 'RFID Solutions',
    description: 'End-to-end UHF, HF, and NFC RFID tags, readers, and middleware analytics platforms.',
  },
  'ble-beacons': {
    title: 'BLE Beacon Networks',
    description: 'Bluetooth Low Energy beacons for indoor positioning, wayfinding, and proximity analytics.',
  },
  'amr-systems': {
    title: 'AMR Systems',
    description: 'Autonomous mobile robot fleet orchestration for warehouse and industrial automation.',
  },
  'warehouse-automation': {
    title: 'Warehouse Automation',
    description: 'AS/RS, conveyor integration, pick-to-light, and WMS automation solutions.',
  },
  'predictive-maintenance': {
    title: 'Predictive Maintenance',
    description: 'IoT sensor telemetry and ML-driven failure forecasting to eliminate unplanned downtime.',
  },
  'industrial-iot': {
    title: 'Industrial IoT Platform',
    description: 'Connected edge computing, digital twins, and cloud telemetry for Industry 4.0.',
  },
  'security-labels': {
    title: 'Security Labels',
    description: 'Tamper-evident holographic security labels and serialized anti-counterfeiting seals.',
  },
  'brand-protection': {
    title: 'Brand Protection',
    description: 'Multi-layered physical and digital authentication systems protecting brand integrity.',
  },
  'document-security': {
    title: 'Document Security',
    description: 'High-security intaglio, UV, and holographic authentication for official certificates.',
  },
  'tax-stamps': {
    title: 'Tax Stamps',
    description: 'Serialized holographic tax stamps with track and trace revenue compliance.',
  },
  'custom-holograms': {
    title: 'Custom Holograms',
    description: 'Bespoke holographic mastering and high-security foil production for enterprises.',
  },
  'track-trace': {
    title: 'Track & Trace',
    description: 'End-to-end serialization, aggregation, and cloud supply-chain visibility.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = SOLUTION_META[slug];
  const fallbackTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return createPageMetadata({
    title: info?.title || fallbackTitle,
    description:
      info?.description ||
      `Explore ${fallbackTitle} solutions engineered by ARRTECH APPS AND DATA SOLUTIONS.`,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = SOLUTION_META[slug];
  const fallbackTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  const title = info?.title || fallbackTitle;
  const description =
    info?.description ||
    `Explore ${fallbackTitle} solutions engineered by ARRTECH APPS AND DATA SOLUTIONS.`;

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/software/government-e-governance' },
    { name: title, path: `/solutions/${slug}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url: `${SITE_URL}/solutions/${slug}`,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: 'India',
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
