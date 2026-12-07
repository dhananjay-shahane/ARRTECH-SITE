import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LIGHT_BLUR_DATA_URL } from '@/lib/image-utils';

const footerSections = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/company' },
      { label: 'Team @ ARRTECH', href: '/team' },
      { label: 'Projects & Portfolio', href: '/projects' },
      { label: 'E-Governance', href: '/governance' },
      { label: 'Blog & Insights', href: '/blog' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Software Products',
    links: [
      { label: 'Poskdhara E-Commerce Webapp', href: '/software/poskdhara-e-commerce-webapp' },
      { label: 'Ontime Trading App', href: '/software/ontime-trading-app' },
      { label: 'Yarn & Knots E-Commerce', href: '/software/yarn-knots-e-commerce-website' },
      { label: 'EV Charging Station App', href: '/software/ev-charging-station-app' },
      { label: 'Kirana Store App', href: '/software/kirana-store-app' },
    ],
  },
  {
    title: 'Enterprise Services',
    links: [
      { label: 'Software & SaaS Development', href: '/software/software-saas-development' },
      { label: 'Web & Mobile App Dev', href: '/software/web-mobile-app-dev-flutter-react' },
      { label: 'E-Commerce Platforms', href: '/software/e-commerce-platforms' },
      { label: 'UI/UX Design & Branding', href: '/software/ui-ux-design-branding' },
      { label: 'DevOps, CI/CD & Automation', href: '/software/devops-ci-cd-automation' },
      { label: 'ERP & CRM Solutions', href: '/software/erp-crm-solutions' },
      { label: 'Startup Product Scaling', href: '/software/startup-product-scaling' },
      { label: 'AMC & 24/7 Support', href: '/software/amc-24-7-technical-support' },
    ],
  },
  {
    title: 'AI, Cloud & Govt IT',
    links: [
      { label: 'AI/ML & LLM Solutions', href: '/software/ai-ml-llm-solutions' },
      { label: 'Cloud Systems & Infrastructure', href: '/software/cloud-systems-infrastructure' },
      { label: 'IT Consulting & Advisory', href: '/software/it-consulting-advisory' },
      { label: 'Fintech & Healthcare IT', href: '/software/fintech-healthcare-it' },
      { label: 'Government E-Governance', href: '/software/government-e-governance' },
      { label: 'Smart City IT Infrastructure', href: '/software/smart-city-it-infrastructure' },
      { label: 'GeM Portal Bidding & Tenders', href: '/software/gem-portal-bidding-tenders' },
    ],
  },
  {
    title: 'Identity & Smart Systems',
    links: [
      { label: 'Aadhaar eKYC & Auth', href: '/solutions/aadhaar-kyc' },
      { label: 'Biometric Authentication', href: '/solutions/biometric-authentication' },
      { label: 'RFID Management Dashboard', href: '/solutions/rfid-dashboard' },
      { label: 'Access Control Software', href: '/solutions/access-software' },
      { label: 'Visitor Management (VMS)', href: '/solutions/vms-software' },
      { label: 'Smart Attendance Systems', href: '/solutions/smart-attendance' },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-[#0b101e] text-white relative overflow-hidden pt-16 pb-8 border-t border-white/5">
      {/* Abstract Constellation/Dot Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Faint blue glow in background */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Brand & Action Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-12 mb-12 border-b border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <Link
              href="/"
              className="bg-white rounded-2xl p-3 shadow-lg border border-white/20 shrink-0 hover:scale-105 transition-transform"
              aria-label="ARRTECH Home"
            >
              <Image
                src="/arrtech_logo.webp"
                alt="ARRTECH APPS AND DATA SOLUTIONS Logo"
                width={96}
                height={96}
                loading="lazy"
                placeholder="blur"
                blurDataURL={LIGHT_BLUR_DATA_URL}
                sizes="96px"
                className="w-20 h-20 object-contain"
              />
            </Link>
            <div>
              <Logo variant="inverted" priority={false} />
              <p className="text-white/60 text-sm max-w-md mt-3 leading-relaxed">
                Engineering scalable web, mobile, AI/LLM, cloud infrastructure, and enterprise software platforms from Navi Mumbai, India.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-white/75">
                <a
                  href="mailto:info@arrtech.in"
                  className="inline-flex items-center gap-1.5 hover:text-[#ff6b35] transition-colors font-medium"
                >
                  <Mail size={14} className="text-[#ff6b35]" />
                  info@arrtech.in
                </a>
                <a
                  href="tel:+919372209322"
                  className="inline-flex items-center gap-1.5 hover:text-[#ff6b35] transition-colors font-medium"
                >
                  <Phone size={14} className="text-[#ff6b35]" />
                  +91 9372209322
                </a>
                <span className="inline-flex items-center gap-1.5 text-white/60">
                  <MapPin size={14} className="text-[#ff6b35]" />
                  Navi Mumbai, Maharashtra, India
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ff5511] text-white px-6 py-3 rounded-md font-bold text-sm transition-colors shadow-lg"
            >
              Get a Free Quote <ArrowUpRight size={16} strokeWidth={2.5} />
            </Link>

            <a
              href="https://wa.me/919372209322"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-white/20 rounded-lg px-4 py-2 hover:bg-white/5 transition-colors"
            >
              <div className="p-1.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-[11px] font-bold">Direct & HR Inquiry</span>
                <span className="text-white/80 text-[11px]">+91 9372209322</span>
              </div>
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 mb-12">
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col">
              <h4 className="font-bold text-white text-sm mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/55 hover:text-white transition-colors text-[13px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/55">
          <p>{new Date().getFullYear()} © Copyright ARRTECH APPS AND DATA SOLUTIONS. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:info@arrtech.in" className="hover:text-white transition-colors">
              info@arrtech.in
            </a>
            <span>|</span>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <span>|</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
