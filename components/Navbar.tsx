'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { useLanguage } from '@/lib/language-context';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Sparkles, 
  CreditCard,
  Globe2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/', labelEn: 'Home', labelHi: 'होम' },
  { href: '/services', labelEn: 'Services', labelHi: 'सेवाएं' },
  { href: '/tools', labelEn: 'PDF & AI Tools (33+)', labelHi: 'पीडीएफ व एआई टूल्स (33+)' },
  { href: '/features', labelEn: 'Why Choose Us', labelHi: 'खासियत' },
  { href: '/reviews', labelEn: 'Google Reviews', labelHi: 'रिव्यूज (Google)' },
  { href: '/about', labelEn: 'About Us', labelHi: 'हमारे बारे में' },
  { href: '/contact', labelEn: 'Contact Us', labelHi: 'संपर्क' },
  { 
    href: '/order', 
    labelEn: 'Order & Pay Online', 
    labelHi: 'ऑनलाइन आर्डर व पेमेंट', 
    highlight: true 
  },
];

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Proactively prewarm all pages in browser cache immediately on load
  useEffect(() => {
    NAV_LINKS.forEach((link) => {
      try {
        router.prefetch(link.href);
      } catch {
        // Safe failover
      }
    });
  }, [router]);

  const handlePrefetch = (href: string) => {
    try {
      router.prefetch(href);
    } catch {
      // Safe failover
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Bar with location, timings and direct helpline */}
      <div className="bg-slate-900 text-slate-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{lang === 'hi' ? 'मेलाघाट रोड, कञ्जाबाग, खटीमा (उत्तराखंड)' : 'Melaghat Road, Kanjabag, Khatima, Uttarakhand'}</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{lang === 'hi' ? 'सोम - रवि: सुबह 8:00 से रात 9:00 बजे' : 'Mon - Sun: 8:00 AM - 9:00 PM'}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Quick Home Service badge */}
            <span className="hidden md:inline-flex items-center gap-1 text-emerald-400 font-medium bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-700/50">
              <ShieldCheck className="w-3 h-3" />
              {lang === 'hi' ? 'घर बैठे 100% काम व ऑनलाइन पेमेंट' : '100% Home Service & Online Payment'}
            </span>

            {/* Direct Helpline */}
            <a 
              href="tel:9412901832" 
              className="flex items-center gap-1 font-semibold text-orange-400 hover:text-orange-300 transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>9412901832</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              if (link.highlight) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onMouseEnter={() => handlePrefetch(link.href)}
                    onPointerDown={() => handlePrefetch(link.href)}
                    id="nav-order-online-btn"
                    className="ml-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  onMouseEnter={() => handlePrefetch(link.href)}
                  onPointerDown={() => handlePrefetch(link.href)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all active:scale-98 cursor-pointer ${
                    isActive
                      ? 'text-orange-600 bg-orange-50 font-semibold'
                      : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
                  }`}
                >
                  {lang === 'hi' ? link.labelHi : link.labelEn}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons (Language Switcher + WhatsApp CTA) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              id="lang-switcher-btn"
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-400 active:scale-95 bg-white text-slate-800 text-xs font-semibold shadow-xs transition-all cursor-pointer"
              title="Change Language / भाषा बदलें"
            >
              <Globe2 className="w-3.5 h-3.5 text-slate-500" />
              <span>{lang === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>

            {/* Quick WhatsApp Connect */}
            <a
              href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20want%20to%20inquire%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-cta"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-xs hover:shadow transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Lang Button */}
            <button
              onClick={toggleLang}
              type="button"
              className="px-2 py-1 rounded border border-slate-300 bg-white text-slate-800 text-xs font-bold active:scale-95 transition-transform"
            >
              {lang === 'hi' ? 'EN' : 'हिंदी'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              id="mobile-menu-toggle-btn"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 active:scale-95 transition-transform focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  onMouseEnter={() => handlePrefetch(link.href)}
                  onTouchStart={() => handlePrefetch(link.href)}
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium active:scale-98 transition-all ${
                    link.highlight
                      ? 'bg-orange-600 text-white font-semibold shadow-xs'
                      : isActive
                      ? 'bg-orange-50 text-orange-600 font-semibold'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </Link>
              );
            })}
          </div>

          {/* Quick Actions in Mobile Drawer */}
          <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href="tel:9412901832"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold bg-slate-50 hover:bg-slate-100 active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-orange-600" />
              <span>{lang === 'hi' ? 'कॉल 9412901832' : 'Call 9412901832'}</span>
            </a>
            <a
              href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 active:scale-95 transition-transform"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
