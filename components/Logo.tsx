'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  isLink?: boolean;
}

export default function Logo({ size = 'md', showText = true, className = '', isLink = true }: LogoProps) {
  const iconDimensions = {
    sm: { w: 32, h: 32, iconSize: 'w-8 h-8', textTitle: 'text-base', textSub: 'text-[9px]' },
    md: { w: 42, h: 42, iconSize: 'w-10 h-10', textTitle: 'text-lg', textSub: 'text-[10px]' },
    lg: { w: 56, h: 56, iconSize: 'w-14 h-14', textTitle: 'text-2xl', textSub: 'text-xs' },
  }[size];

  const content = (
    <div id="dream-pixel-logo" className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* SVG Icon matching Dream Pixel emblem */}
      <div className={`relative flex items-center justify-center flex-shrink-0 ${iconDimensions.iconSize}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Background subtle curve D in deep navy */}
          <path
            d="M 35 15 C 65 15, 88 32, 88 52 C 88 72, 65 88, 38 88 L 38 72 C 58 72, 72 61, 72 52 C 72 41, 58 31, 35 31 Z"
            fill="#0F172A"
          />
          {/* Inner P loop in energetic orange */}
          <path
            d="M 35 28 C 50 28, 62 36, 62 48 C 62 60, 50 67, 35 67 L 35 55 C 44 55, 49 52, 49 48 C 49 43, 44 40, 35 40 Z"
            fill="#EA580C"
          />
          {/* Vertical stem of D / P */}
          <path
            d="M 22 15 C 22 15, 38 15, 38 15 L 38 88 L 22 88 Z"
            fill="#0F172A"
          />
          {/* Orange accent curve at top-left connection */}
          <path
            d="M 22 36 C 26 26, 34 20, 48 20 C 58 20, 64 25, 64 25 L 58 35 C 58 35, 52 30, 45 30 C 37 30, 30 34, 28 42 Z"
            fill="#F97316"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <div className={`font-black tracking-tight ${iconDimensions.textTitle}`}>
            <span className="text-slate-900">Dream</span>
            <span className="text-orange-600">Pixel</span>
          </div>
          <span className={`font-bold uppercase tracking-[0.24em] text-slate-800 ${iconDimensions.textSub}`}>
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
        className="inline-flex items-center hover:opacity-95 active:scale-98 transition-all cursor-pointer" 
        aria-label="Dream Pixel Technology Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
