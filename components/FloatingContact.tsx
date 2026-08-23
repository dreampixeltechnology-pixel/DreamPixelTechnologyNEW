'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, CreditCard, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function FloatingContact() {
  const { lang } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  React.useEffect(() => {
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
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Scroll to top"
          className="pointer-events-auto w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-lg hover:bg-slate-800 transition-all hover:scale-110"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Action Buttons Group */}
      <div className="pointer-events-auto flex flex-col items-end gap-2.5">
        {/* Quick Order / Pay Pill */}
        <Link
          href="/order"
          id="floating-order-btn"
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <CreditCard className="w-4 h-4" />
          <span>{lang === 'hi' ? 'घर बैठे आर्डर व पेमेंट' : 'Order & Pay Online'}</span>
        </Link>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20need%20assistance%20with%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          id="floating-whatsapp-btn"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden md:inline">{lang === 'hi' ? 'व्हाट्सएप चैट 9412901832' : 'WhatsApp Chat'}</span>
        </a>
      </div>
    </div>
  );
}
