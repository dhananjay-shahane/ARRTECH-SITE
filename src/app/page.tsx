import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { PartnersSection } from '@/components/home/PartnersSection';
import { OurExpertiseSection } from '@/components/home/OurExpertiseSection';
import { OG_IMAGE_PATH, SITE_NAME, SITE_URL } from '@/lib/site-config';

const BeamSection = dynamic(() =>
  import('@/components/home/BeamSection').then((m) => m.BeamSection)
);
const ProvenResultsSection = dynamic(() =>
  import('@/components/home/ProvenResultsSection').then((m) => m.ProvenResultsSection)
);
const OurApproachSection = dynamic(() =>
  import('@/components/home/OurApproachSection').then((m) => m.OurApproachSection)
);
const ProjectsShowcaseSection = dynamic(() =>
  import('@/components/home/ProjectsShowcaseSection').then((m) => m.ProjectsShowcaseSection)
);
const TestimonialsSection = dynamic(() =>
  import('@/components/home/TestimonialsSection').then((m) => m.TestimonialsSection)
);
const BlogSection = dynamic(() =>
  import('@/components/home/BlogSection').then((m) => m.BlogSection)
);

const homeTitle = 'ARRTECH | Custom Software, AI & Cloud Solutions India';
const homeDescription =
  'ARRTECH builds custom enterprise web & mobile apps, AI/LLM platforms, SaaS systems, cloud infrastructure, and e-governance software across India.';

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Custom Enterprise Software & Cloud Platforms`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
    images: [`${SITE_URL}${OG_IMAGE_PATH}`],
  },
};

export default function HomePage() {
  return (
    <div className="bg-background relative overflow-x-hidden">
      {/* Lightweight Static Gradient Backdrop (Zero fixed blur repaints on scroll) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 15%, rgba(249,115,22,0.05), transparent 40%), radial-gradient(circle at 85% 35%, rgba(59,130,246,0.05), transparent 45%)',
        }}
      />

      <div className="relative z-10">
        <Hero />
        <AboutSection />
        <PartnersSection />
        <OurExpertiseSection />
        <BeamSection />
        <ProvenResultsSection />
        <OurApproachSection />
        <ProjectsShowcaseSection />
        <TestimonialsSection />
        <BlogSection />
      </div>
    </div>
  );
}
