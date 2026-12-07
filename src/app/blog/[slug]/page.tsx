'use client';

import { use } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FadeIn } from '@/components/ui';
import { BLOG_POSTS } from '@/constants/blog';
import { DARK_BLUR_DATA_URL, LIGHT_BLUR_DATA_URL } from '@/lib/image-utils';

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const post = BLOG_POSTS.find((item) => item.slug === slug) || BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-foreground">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=75&w=1400&auto=format&fit=crop"
            alt="ARRTECH Editorial Background"
            fill
            priority
            quality={75}
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-wide">
              Read <span className="text-ARRTECH-orange">Article</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Deep insights and technical deep dives from the experts at <span className="text-ARRTECH-orange font-semibold">ARRTECH</span>.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-20 md:py-24">
        <FadeIn>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            {/* Left Side: Cover Image (Sticky) */}
            <div className="w-full lg:w-5/12 order-1 lg:order-1 relative h-full">
              <div className="sticky top-32">
                <div className="relative h-[350px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    loading="lazy"
                    quality={75}
                    placeholder="blur"
                    blurDataURL={LIGHT_BLUR_DATA_URL}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-ARRTECH-orange text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Author Info Card below image */}
                <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                    <Image
                      src="/arrtech-emblem.webp"
                      alt="ARRTECH Editorial Team"
                      width={40}
                      height={40}
                      loading="lazy"
                      sizes="40px"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Written by</p>
                    <p className="text-lg font-bold text-slate-900">{post.author}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Article Content */}
            <div className="w-full lg:w-7/12 order-2 lg:order-2">
              {/* Header Info */}
              <div className="mb-10">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-8 tracking-tight">
                  {post.title}
                </h2>

                <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm md:text-base font-medium border-b border-slate-200 pb-8">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-ARRTECH-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {post.date}
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300 hidden md:block"></div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-ARRTECH-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {post.readTime}
                  </div>
                </div>
              </div>

              {/* Prose Content */}
              <article className="prose prose-lg prose-slate prose-headings:text-slate-900 prose-a:text-ARRTECH-orange hover:prose-a:text-ARRTECH-orange/80 prose-img:rounded-xl max-w-none">
                <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light mb-10">
                  {post.intro}
                </p>

                {post.sections.map((section, idx) => (
                  <div key={section.heading}>
                    <h3>{section.heading}</h3>
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet.label}>
                            <strong>{bullet.label}:</strong> {bullet.text}
                          </li>
                        ))}
                      </ul>
                    )}
                    {idx === 0 && (
                      <div className="my-12">
                        <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                          <Image
                            src={post.secondaryImage}
                            alt={`${post.title} Architecture Visualization`}
                            fill
                            loading="lazy"
                            quality={75}
                            placeholder="blur"
                            blurDataURL={LIGHT_BLUR_DATA_URL}
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm text-center text-slate-400 mt-3 font-medium">
                          Real-world engineering telemetry and architecture implementation.
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                <blockquote className="border-l-4 border-ARRTECH-orange bg-white shadow-sm p-6 italic text-slate-700 my-10 rounded-r-lg">
                  &ldquo;{post.quote}&rdquo;
                </blockquote>
              </article>

              {/* Footer / Navigation */}
              <div className="mt-16 pt-8 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => router.push('/blog')}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white shadow-sm border border-slate-200 rounded-full font-bold text-slate-600 hover:border-ARRTECH-orange hover:text-ARRTECH-orange transition-all cursor-pointer z-10 relative"
                >
                  ← Back to Blog
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
