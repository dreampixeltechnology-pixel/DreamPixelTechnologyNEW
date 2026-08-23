'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useLanguage } from '@/lib/language-context';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  CreditCard,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

export default function Footer() {
  const { lang } = useLanguage();

  const quickLinks = [
    { href: '/', labelEn: 'Home', labelHi: 'होम' },
    { href: '/services', labelEn: 'All Services', labelHi: 'सभी सेवाएं' },
    { href: '/tools', labelEn: 'Free Online Tools (10+)', labelHi: 'मुफ्त ऑनलाइन टूल्स (10+)' },
    { href: '/features', labelEn: 'Why Choose Us', labelHi: 'हमारी खासियत' },
    { href: '/reviews', labelEn: 'Google Reviews (QR)', labelHi: 'गूगल रिव्यूज व QR' },
    { href: '/about', labelEn: 'About Dream Pixel', labelHi: 'हमारे बारे में' },
    { href: '/contact', labelEn: 'Contact & Map', labelHi: 'संपर्क व लोकेशन' },
    { href: '/order', labelEn: 'Order & Pay Online', labelHi: 'ऑनलाइन आर्डर व पेमेंट' },
  ];

  const popularGovtServices = [
    { labelEn: 'Birth / Death / Marriage Certificate', labelHi: 'जन्म/मृत्यु/विवाह प्रमाण पत्र' },
    { labelEn: 'PAN Card (New / Correction)', labelHi: 'पैन कार्ड (नया/संशोधन)' },
    { labelEn: 'Ayushman Bharat Card', labelHi: 'आयुष्मान गोल्डन कार्ड' },
    { labelEn: 'Parivar Register Nakal', labelHi: 'परिवार रजिस्टर नकल' },
    { labelEn: 'EPFO PF Withdrawal', labelHi: 'ईपीएफ खाते से पैसा निकासी' },
    { labelEn: 'Khasra Khatauni (Bhulekh)', labelHi: 'खसरा खतौनी भूलेख' },
    { labelEn: 'All Online Job & Exam Forms', labelHi: 'सभी ऑनलाइन फॉर्म्स' },
  ];

  const digitalAgencyServices = [
    { labelEn: 'Website Development', labelHi: 'वेबसाइट डेवलपमेंट' },
    { labelEn: 'Digital Marketing & Ads', labelHi: 'डिजिटल मार्केटिंग' },
    { labelEn: 'Social Media Management', labelHi: 'सोशल मीडिया हैंडलिंग' },
    { labelEn: 'Video Editing & Reels', labelHi: 'वीडियो एडिटिंग व रील्स' },
    { labelEn: 'Google Map Business Listing', labelHi: 'गूगल मैप लिस्टिंग' },
    { labelEn: 'Business WhatsApp Setup', labelHi: 'बिजनेस व्हाट्सएप सेटअप' },
    { labelEn: 'Udyam MSME & Food License', labelHi: 'उद्यम आधार व फूड लाइसेंस' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Highlights Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12 mb-12 border-b border-slate-800">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold">{lang === 'hi' ? 'घर बैठे 100% काम' : '100% Home Service'}</h4>
              <p className="text-slate-400 text-xs">{lang === 'hi' ? 'व्हाट्सएप पर डाक्यूमेंट्स भेजें' : 'Send docs on WhatsApp'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold">{lang === 'hi' ? 'सुपर फास्ट सर्विस' : 'Instant & Fast Delivery'}</h4>
              <p className="text-slate-400 text-xs">{lang === 'hi' ? 'बिना लाइन लगे तुरंत काम' : 'Zero queue & no delays'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold">{lang === 'hi' ? 'ऑनलाइन पेमेंट स्वीकृत' : 'UPI & Online Pay'}</h4>
              <p className="text-slate-400 text-xs">{lang === 'hi' ? 'GPay, PhonePe, Paytm, UPI' : 'Scan & pay seamlessly'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold">{lang === 'hi' ? '100% भरोसेमंद' : 'Verified & Trusted'}</h4>
              <p className="text-slate-400 text-xs">{lang === 'hi' ? 'खटीमा का प्रतिष्ठित साइबर कैफे' : 'Serving Khatima faithfully'}</p>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info & Address */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-2.5 rounded-xl inline-block shadow-sm">
              <Logo size="md" />
            </div>

            <p className="text-slate-300 text-sm leading-relaxed pr-4">
              {lang === 'hi'
                ? 'ड्रीम पिक्सल टेक्नोलॉजी (खटीमा) - आपकी सभी सरकारी योजनाओं, प्रमाण पत्रों, ऑनलाइन फॉर्म्स, प्रिंटिंग के साथ-साथ वेबसाइट डेवलपमेंट, डिजिटल मार्केटिंग और सोशल मीडिया मैनेजमेंट का भरोसेमंद केंद्र।'
                : 'Dream Pixel Technology (Khatima) - Your trusted one-stop destination for citizen e-governance services, government certificates, online forms, along with high-end Website Development, Social Media, and Digital Marketing.'}
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-2.5 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <span>
                  <strong>{lang === 'hi' ? 'पता:' : 'Address:'}</strong> Melaghat Road, Kanjabag, Khatima, Uttarakhand (262308)
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="tel:9412901832" className="text-white font-medium hover:text-orange-400 transition-colors">
                  +91 9412901832
                </a>
                <span className="text-slate-500">|</span>
                <a 
                  href="https://wa.me/919412901832" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="mailto:dreampixeltechnology@gmail.com" className="text-slate-300 hover:text-orange-400 transition-colors">
                  dreampixeltechnology@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-slate-300">dreampixeltechnology.in</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              {lang === 'hi' ? 'मुख्य पृष्ठ' : 'Quick Pages'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    prefetch={true}
                    className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600" />
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Citizen Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {lang === 'hi' ? 'सरकारी सेवाएं' : 'Govt Services'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {popularGovtServices.map((srv, idx) => (
                <li key={idx}>
                  <Link 
                    href="/services" 
                    className="text-slate-400 hover:text-emerald-400 transition-colors block line-clamp-1"
                  >
                    {lang === 'hi' ? srv.labelHi : srv.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Agency & Tech Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              {lang === 'hi' ? 'डिजिटल व टेक सेवाएं' : 'Digital & Tech'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {digitalAgencyServices.map((srv, idx) => (
                <li key={idx}>
                  <Link 
                    href="/services" 
                    className="text-slate-400 hover:text-blue-400 transition-colors block line-clamp-1"
                  >
                    {lang === 'hi' ? srv.labelHi : srv.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Banner: Payment Modes & Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-slate-400 font-medium">{lang === 'hi' ? 'स्वीकृत भुगतान:' : 'Accepted Payments:'}</span>
            <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-medium">Google Pay</span>
            <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-medium">PhonePe</span>
            <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-medium">Paytm</span>
            <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-medium">BHIM UPI (7830842056@okbizaxis)</span>
            <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-medium">NetBanking</span>
          </div>

          <div className="text-center md:text-right text-slate-400">
            <p>© {new Date().getFullYear()} Dream Pixel Technology, Khatima. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
