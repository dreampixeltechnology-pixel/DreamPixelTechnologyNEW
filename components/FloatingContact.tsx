'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, CreditCard, ChevronUp, Phone } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function FloatingContact() {
  const { lang } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Scroll to top"
          className="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95 border border-slate-700"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Action Buttons */}
      <div className="pointer-events-auto flex items-center gap-2">
        {/* Floating Order Pill */}
        <Link
          href="/order"
          id="floating-order-btn"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 active:scale-95 border border-orange-500/30"
        >
          <CreditCard className="w-4 h-4" />
          <span>{lang === 'hi' ? 'ऑनलाइन आर्डर व पेमेंट' : 'Order & Pay Online'}</span>
        </Link>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20need%20assistance%20with%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          id="floating-whatsapp-btn"
          className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95 border border-emerald-500/40"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline">
            {lang === 'hi' ? 'व्हाट्सएप चैट 9412901832' : 'WhatsApp Chat'}
          </span>
        </a>
      </div>
    </div>
  );
}
