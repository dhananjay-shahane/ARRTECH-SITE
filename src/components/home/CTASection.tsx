'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { FadeIn } from '@/components/ui';
import { motion } from 'framer-motion';
import { SECTION_HEADING_STYLES } from '@/constants/theme';
import { LIGHT_BLUR_DATA_URL } from '@/lib/image-utils';

export const CTASection = () => {
  return (
    <section
      className="py-12 md:py-16 relative z-20 overflow-visible bg-gradient-to-r from-[#e63946] via-[#f77f00] to-[#f4a261]"
    >
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-transparent z-[1]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[280px] md:min-h-[340px]">
            {/* Left - Content */}
            <div className="flex flex-col justify-center px-4 md:px-12 lg:px-16 py-6">
              <h2 className={SECTION_HEADING_STYLES.light}>
                Secure your <br />
                Digital Future
              </h2>

              <p className="text-base md:text-lg text-white/95 mb-8 max-w-lg font-light drop-shadow-sm">
                Join 500+ enterprises leveraging ARRTECH APPS AND DATA SOLUTIONS for next-gen software and digital platform solutions across India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://calendly.com/dhananjayshahane24/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-foreground font-bold text-base px-8 py-4 rounded-full hover:bg-white/90 transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
                >
                  Schedule Meeting <Calendar size={18} />
                </a>
                <Link
                  href="/software/software-saas-development"
                  className="bg-transparent border-2 border-white text-white font-bold text-base px-8 py-4 rounded-full hover:bg-white hover:text-foreground transition-all text-center"
                >
                  Explore Platforms
                </Link>
              </div>
            </div>

            {/* Right - Brand Logo Showcase */}
            <div className="relative flex items-center justify-center py-6">
              <motion.div
                className="relative w-[220px] sm:w-[270px] md:w-[310px] aspect-square rounded-[2rem] bg-white/95 p-7 md:p-9 shadow-[0_25px_60px_rgba(15,23,42,0.28)] border border-white/80 backdrop-blur-md flex items-center justify-center"
                animate={{
                  y: [0, -12, 0],
                  rotate: [-1.5, 1.5, -1.5],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.04 }}
              >
                <Image
                  src="/arrtech_logo.webp"
                  alt="ARRTECH APPS AND DATA SOLUTIONS Logo"
                  width={310}
                  height={310}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={LIGHT_BLUR_DATA_URL}
                  sizes="(max-width: 640px) 220px, (max-width: 768px) 270px, 310px"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default CTASection;
