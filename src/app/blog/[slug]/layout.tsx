import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/constants/blog';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return createPageMetadata({
      title: 'Article',
      description: 'Technical insights and articles from ARRTECH APPS AND DATA SOLUTIONS.',
      path: `/blog/${slug}`,
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
