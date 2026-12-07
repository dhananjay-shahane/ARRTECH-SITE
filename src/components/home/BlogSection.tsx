'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { SECTION_HEADING_STYLES } from '@/constants/theme';
import { BLOG_POSTS } from '@/constants/blog';
import { DARK_BLUR_DATA_URL } from '@/lib/image-utils';

const featuredPosts = BLOG_POSTS.slice(0, 3);

export const BlogSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
  const leadPost = featuredPosts[0];
  const secondaryPosts = featuredPosts.slice(1);

  return (
    <section
      className="py-16 md:py-24 bg-white relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(#e5e7eb 2px, transparent 2px)',
        backgroundSize: '24px 24px'
      }}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className={SECTION_HEADING_STYLES.primary}>
            Latest Technology <span className="text-ARRTECH-orange font-semibold">News</span> And <span className="text-ARRTECH-orange font-semibold">Blog</span>
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-medium">
            Discover All That&apos;s Trending In Technology, Business, Enterprises, And Outside
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Featured Post (Left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative h-[400px] md:h-[500px] rounded-sm overflow-hidden bg-slate-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <Link href={`/blog/${leadPost.slug}`} className="block w-full h-full">
              <Image
                src={leadPost.image}
                alt={leadPost.title}
                fill
                loading="lazy"
                quality={75}
                placeholder="blur"
                blurDataURL={DARK_BLUR_DATA_URL}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Category Pill */}
              <div className="absolute top-6 left-6 z-20 bg-[#F97316] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                {leadPost.category}
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 flex flex-col justify-end p-6 md:p-8">
                <h3 className="text-white text-xl md:text-2xl font-bold mb-3 leading-tight group-hover:text-[#F97316] transition-colors">
                  {leadPost.title}
                </h3>
                <div className="flex items-center text-white/80 text-sm font-medium">
                  <span>{leadPost.date}</span>
                  <span className="mx-2">|</span>
                  <span className="hover:text-white transition-colors">Continue Reading</span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Right Column (Stacked Posts) */}
          <div className="flex flex-col gap-6">
            {secondaryPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.95, x: 20 }}
                transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                className="group relative h-[190px] md:h-[238px] rounded-sm overflow-hidden bg-slate-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Link href={`/blog/${post.slug}`} className="block w-full h-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    loading="lazy"
                    quality={75}
                    placeholder="blur"
                    blurDataURL={DARK_BLUR_DATA_URL}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-20 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {post.category}
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 flex flex-col justify-end p-5">
                    <h3 className="text-white text-base md:text-lg font-bold mb-2 leading-snug group-hover:text-[#F97316] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <div className="flex items-center text-white/80 text-xs font-medium">
                      <span>{post.date}</span>
                      <span className="mx-2">|</span>
                      <span className="hover:text-white transition-colors">Continue Reading</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
