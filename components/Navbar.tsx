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
  ShieldCheck,
  Star,
  FileBadge,
  Layers,
  ArrowRight
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/', labelEn: 'Home', labelHi: 'होम' },
  { href: '/services', labelEn: 'Services', labelHi: 'सेवाएं', badge: '35+' },
  { href: '/tools', labelEn: 'Free Tools', labelHi: 'मुफ्त टूल्स', badge: 'Free' },
  { href: '/features', labelEn: 'Why Us', labelHi: 'खासियत' },
  { href: '/reviews', labelEn: 'Reviews', labelHi: 'रिव्यूज', star: true },
  { href: '/about', labelEn: 'About', labelHi: 'परिचय' },
  { href: '/contact', labelEn: 'Contact', labelHi: 'संपर्क' },
];

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Prewarm navigation links
  useEffect(() => {
    NAV_LINKS.forEach((link) => {
      try {
        router.prefetch(link.href);
      } catch {
        // Safe failover
      }
    });
    try {
      router.prefetch('/order');
    } catch {
      // Safe failover
    }
  }, [router]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrefetch = (href: string) => {
    try {
      router.prefetch(href);
    } catch {
      // Safe failover
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200">
      {/* 1. Top Announcement / Micro Header Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-3 sm:px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Location & Timings */}
          <div className="flex items-center gap-4 flex-wrap text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-slate-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="line-clamp-1">
                {lang === 'hi' 
                  ? 'मेलाघाट रोड, कञ्जाबाग, खटीमा (उत्तराखंड)' 
                  : 'Melaghat Road, Kanjabag, Khatima (Uttarakhand)'}
              </span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{lang === 'hi' ? 'सुबह 8:00 से रात 9:00 बजे' : 'Open: 8:00 AM - 9:00 PM'}</span>
            </span>
          </div>

          {/* Quick Helpline & Language Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Home Service Badge */}
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/50">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>{lang === 'hi' ? 'घर बैठे 100% काम' : 'Doorstep Online Service'}</span>
            </span>

            {/* Helpline Call */}
            <a 
              href="tel:9412901832" 
              className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>9412901832</span>
            </a>

            {/* Language Switcher Pill */}
            <button
              onClick={toggleLang}
              id="top-lang-btn"
              type="button"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
              title="Change Language"
            >
              <Globe2 className="w-3 h-3 text-orange-400" />
              <span>{lang === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main Desktop & Mobile Navbar */}
      <div className={`w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-2xs'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-17 sm:h-18">
            
            {/* Brand Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <Logo size="md" theme="light" />
            </div>

            {/* Center Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onMouseEnter={() => handlePrefetch(link.href)}
                    onPointerDown={() => handlePrefetch(link.href)}
                    className={`relative px-3 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'text-orange-600 bg-orange-50/90 font-extrabold shadow-2xs'
                        : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                    {link.badge && (
                      <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full uppercase leading-tight ${
                        link.badge === 'Free'
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-orange-100 text-orange-700 border border-orange-200'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                    {link.star && (
                      <span className="flex items-center text-[10px] font-bold text-amber-500 bg-amber-50 border border-amber-200 px-1 rounded-sm">
                        <Star className="w-2.5 h-2.5 fill-amber-400" />
                        5.0
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTAs: Order Online & WhatsApp */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              {/* WhatsApp Quick Connect */}
              <a
                href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20want%20to%20apply%20for%20a%20service"
                target="_blank"
                rel="noopener noreferrer"
                id="nav-whatsapp-cta"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>

              {/* Order & Pay Online CTA */}
              <Link
                href="/order"
                prefetch={true}
                onMouseEnter={() => handlePrefetch('/order')}
                id="nav-order-online-btn"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                <CreditCard className="w-4 h-4" />
                <span>{lang === 'hi' ? 'ऑनलाइन आर्डर व पेमेंट' : 'Order & Pay Online'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/order"
                prefetch={true}
                className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold flex items-center gap-1 shadow-2xs"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'आर्डर' : 'Order'}</span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                type="button"
                id="mobile-menu-toggle-btn"
                className="p-2 rounded-xl text-slate-800 hover:bg-slate-100 active:scale-95 transition-all focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white shadow-xl animate-in slide-in-from-top-2 duration-150">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            
            {/* Quick Links Grid */}
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onClick={closeMobileMenu}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-orange-50 text-orange-600 border border-orange-200/80'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200/60'
                    }`}
                  >
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                    {link.badge && (
                      <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-orange-600 text-white">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Mobile CTAs Bar */}
            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
              <a
                href="tel:9412901832"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 active:scale-95 transition-all shadow-xs"
              >
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>Call 9412901832</span>
              </a>

              <a
                href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 active:scale-95 transition-all shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Order Full Width CTA */}
            <Link
              href="/order"
              prefetch={true}
              onClick={closeMobileMenu}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
            >
              <CreditCard className="w-4 h-4" />
              <span>{lang === 'hi' ? 'घर बैठे ऑनलाइन आर्डर व पेमेंट करें' : 'Order & Pay Online from Home'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}
