import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'inverted';
  priority?: boolean;
  showEmblem?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'default',
  priority = true,
  showEmblem = false,
}) => {
  const isInverted = variant === 'inverted';

  return (
    <div className={`flex items-center ${showEmblem ? 'gap-2.5' : ''} group cursor-pointer select-none ${className}`}>
      {showEmblem && (
        <div
          className={`relative h-9 w-9 md:h-10 md:w-10 rounded-full overflow-hidden shrink-0 flex items-center justify-center ${
            isInverted ? 'bg-white/95 p-0.5 shadow-sm' : ''
          }`}
        >
          <Image
            src="/arrtech-emblem.webp"
            alt="ARRTECH Logo"
            width={40}
            height={40}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            sizes="40px"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Brand Text */}
      <div className="flex flex-col text-left">
        <span
          className={`text-xl md:text-2xl font-black tracking-tight transition-colors duration-300 ${
            isInverted ? 'text-white' : 'text-foreground'
          }`}
        >
          ARRTECH
        </span>
        <span
          className={`text-[9px] md:text-[10px] font-extrabold tracking-[0.08em] uppercase transition-colors duration-300 -mt-1 whitespace-nowrap ${
            isInverted ? 'text-white/75' : 'text-foreground-secondary/90'
          }`}
        >
          APPS AND DATA SOLUTIONS
        </span>
      </div>
    </div>
  );
};

export default Logo;
