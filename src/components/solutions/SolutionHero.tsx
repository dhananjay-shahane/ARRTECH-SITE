'use client';

import Image from 'next/image';

interface SolutionHeroProps {
  title: string;
  image: string;
}

export function SolutionHero({ title, image }: SolutionHeroProps) {
  return (
    <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 mb-10 group border border-white/10">
      <Image
        alt={title}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        src={image}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 75vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60"></div>
    </div>
  );
}
