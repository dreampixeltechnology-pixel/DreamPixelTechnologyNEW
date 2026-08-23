'use client';

import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Star, 
  ExternalLink, 
  Download, 
  Printer, 
  Copy, 
  Check, 
  Sparkles,
  Smartphone,
  ShieldCheck
} from 'lucide-react';

interface GoogleReviewCardProps {
  showActions?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function GoogleReviewCard({ 
  showActions = true, 
  size = 'md',
  className = '' 
}: GoogleReviewCardProps) {
  const [copied, setCopied] = useState(false);

  // Exact Google Search & Maps Review URL for DreamPixel Technology Khatima
  const googleReviewUrl = 'https://maps.google.com/?q=DreamPixel+Technology+Khatima';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(googleReviewUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const qrSizes = {
    sm: 140,
    md: 180,
    lg: 220,
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Official Google Business Profile QR Card (Faithful to Google Poster Page 2) */}
      <div 
        id="google-qr-poster-card"
        className="w-full max-w-sm bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 text-center relative overflow-hidden transition-transform hover:shadow-2xl"
      >
        {/* Subtle Decorative Background Arch */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/60 to-transparent pointer-events-none" />

        {/* Top Google Logo */}
        <div className="relative flex items-center justify-center gap-1 mb-1 font-bold text-2xl tracking-tight select-none">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>

        {/* Subtitle */}
        <h3 className="relative text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mb-5">
          Check us out on Google
        </h3>

        {/* 4-Color Google Border QR Wrapper */}
        <div className="relative mx-auto inline-block p-4 rounded-3xl bg-white shadow-md border-2 border-slate-100 mb-5 group">
          {/* 4 Corner Google Colored Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#4285F4] rounded-tl-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#EA4335] rounded-tr-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#34A853] rounded-bl-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#FBBC05] rounded-br-3xl pointer-events-none" />

          {/* QR Code SVG */}
          <div className="relative bg-white p-1 rounded-xl">
            <QRCodeSVG
              value={googleReviewUrl}
              size={qrSizes[size]}
              level="H"
              includeMargin={false}
              className="mx-auto"
            />
            {/* Center G Icon Badge */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border-2 border-slate-100">
                <span className="font-extrabold text-base text-[#4285F4]">G</span>
              </div>
            </div>
          </div>
        </div>

        {/* Business Name Footer */}
        <div className="relative">
          <p className="text-base font-black text-slate-900 tracking-wide">
            DreamPixel Technology
          </p>
          <div className="flex items-center justify-center gap-1 mt-1">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-700 ml-1">5.0 ★ Google Rating</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Melaghat Road, Kanjabag, Khatima (UK)
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="w-full max-w-sm flex flex-col gap-2.5 mt-5">
          <a
            href={googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
          >
            <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
            <span>Write a Google Review</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyLink}
              type="button"
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              type="button"
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Sticker</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
