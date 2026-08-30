'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  isLink?: boolean;
  theme?: 'light' | 'dark';
}

export default function Logo({ 
  size = 'md', 
  showText = true, 
  className = '', 
  isLink = true,
  theme = 'light' 
}: LogoProps) {
  const iconDimensions = {
    sm: { iconSize: 'w-7 h-7 sm:w-8 sm:h-8', textTitle: 'text-base sm:text-lg', textSub: 'text-[9px]' },
    md: { iconSize: 'w-9 h-9 sm:w-10 sm:h-10', textTitle: 'text-lg sm:text-xl', textSub: 'text-[10px]' },
    lg: { iconSize: 'w-12 h-12 sm:w-14 sm:h-14', textTitle: 'text-2xl sm:text-3xl', textSub: 'text-xs' },
  }[size];

  const isDark = theme === 'dark';
  const primarySvgFill = isDark ? '#FFFFFF' : '#0F172A';

  const content = (
    <div id="dream-pixel-logo" className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* SVG Icon matching Dream Pixel emblem */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconDimensions.iconSize}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-xs transition-transform duration-200"
        >
          {/* Background subtle curve D */}
          <path
            d="M 35 15 C 65 15, 88 32, 88 52 C 88 72, 65 88, 38 88 L 38 72 C 58 72, 72 61, 72 52 C 72 41, 58 31, 35 31 Z"
            fill={primarySvgFill}
          />
          {/* Inner P loop in energetic orange */}
          <path
            d="M 35 28 C 50 28, 62 36, 62 48 C 62 60, 50 67, 35 67 L 35 55 C 44 55, 49 52, 49 48 C 49 43, 44 40, 35 40 Z"
            fill="#EA580C"
          />
          {/* Vertical stem of D / P */}
          <path
            d="M 22 15 C 22 15, 38 15, 38 15 L 38 88 L 22 88 Z"
            fill={primarySvgFill}
          />
          {/* Orange accent curve at top-left connection */}
          <path
            d="M 22 36 C 26 26, 34 20, 48 20 C 58 20, 64 25, 64 25 L 58 35 C 58 35, 52 30, 45 30 C 37 30, 30 34, 28 42 Z"
            fill="#F97316"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className={`font-black tracking-tight ${iconDimensions.textTitle}`}>
            <span className={isDark ? 'text-white' : 'text-slate-900'}>Dream</span>
            <span className="text-orange-500">Pixel</span>
          </div>
          <span className={`font-extrabold uppercase tracking-[0.24em] mt-0.5 ${
            isDark ? 'text-slate-400' : 'text-slate-700'
          } ${iconDimensions.textSub}`}>
            Technology
          </span>
        </div>
      )}
    </div>
  );

  if (isLink) {
    return (
      <Link 
        href="/" 
        prefetch={true}
        className="inline-flex items-center hover:opacity-90 active:scale-98 transition-all cursor-pointer" 
        aria-label="Dream Pixel Technology Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
