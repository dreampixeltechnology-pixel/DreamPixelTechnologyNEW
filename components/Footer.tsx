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
  Star,
  ExternalLink,
  ChevronRight,
  QrCode
} from 'lucide-react';

export default function Footer() {
  const { lang } = useLanguage();

  const quickPages = [
    { href: '/', labelEn: 'Home', labelHi: 'होम' },
    { href: '/services', labelEn: 'All Services (35+)', labelHi: 'सभी सेवाएं (35+)' },
    { href: '/tools', labelEn: 'Free Citizen Tools', labelHi: 'मुफ्त डिजिटल टूल्स' },
    { href: '/features', labelEn: 'Why Choose Us', labelHi: 'हमारी खासियत' },
    { href: '/reviews', labelEn: 'Google Reviews (QR)', labelHi: 'गूगल रिव्यूज व QR' },
    { href: '/about', labelEn: 'About Dream Pixel', labelHi: 'हमारे बारे में' },
    { href: '/contact', labelEn: 'Contact & Map', labelHi: 'संपर्क व लोकेशन' },
    { href: '/order', labelEn: 'Order & Pay Online', labelHi: 'ऑनलाइन आर्डर व पेमेंट', highlight: true },
  ];

  const popularGovtServices = [
    { labelEn: 'Birth & Death Certificate', labelHi: 'जन्म व मृत्यु प्रमाण पत्र' },
    { labelEn: 'Income, Domicile & Caste', labelHi: 'आय, मूल निवास व जाति' },
    { labelEn: 'PAN Card (New & Correction)', labelHi: 'पैन कार्ड (नया/संशोधन)' },
    { labelEn: 'Ayushman Bharat Card (5 Lakh)', labelHi: 'आयुष्मान गोल्डन कार्ड' },
    { labelEn: 'Parivar Register Nakal (e-Swaraj)', labelHi: 'परिवार रजिस्टर नकल' },
    { labelEn: 'Khasra Khatauni (Bhulekh Land)', labelHi: 'खसरा खतौनी भूलेख' },
    { labelEn: 'All Govt Job Exam Forms', labelHi: 'सभी सरकारी ऑनलाइन फॉर्म्स' },
  ];

  const digitalAgencyServices = [
    { labelEn: 'Custom Website Development', labelHi: 'कस्टम वेबसाइट निर्माण' },
    { labelEn: 'Digital Marketing & Ads', labelHi: 'डिजिटल विज्ञापन व मार्केटिंग' },
    { labelEn: 'Social Media Management', labelHi: 'सोशल मीडिया मैनेजमेंट' },
    { labelEn: 'Video Editing & Insta Reels', labelHi: 'वीडियो एडिटिंग व रील्स' },
    { labelEn: 'Google Business Profile Setup', labelHi: 'गूगल मैप बिजनेस लिस्टिंग' },
    { labelEn: 'Udyam MSME & Food License', labelHi: 'उद्यम आधार व फूड लाइसेंस' },
    { labelEn: 'GST & Business Registration', labelHi: 'जीएसटी व बिजनेस रजिस्ट्रेशन' },
  ];

  const freeTools = [
    { href: '/tools/pdf-compressor', labelEn: 'PDF Compressor & Merge', labelHi: 'पीडीएफ कंप्रेस व मर्ज' },
    { href: '/tools/photo-resizer', labelEn: 'Exam Photo & Sign Resizer', labelHi: 'फोटो व साइन रीसाइजर' },
    { href: '/tools/upi-qr-generator', labelEn: 'Instant UPI QR Code Maker', labelHi: 'डायनेमिक UPI क्यूआर कोड' },
    { href: '/tools/age-calculator', labelEn: 'Govt Job Age Calculator', labelHi: 'उम्र व पात्रता कैलकुलेटर' },
    { href: '/tools/image-to-pdf', labelEn: 'Image to PDF Converter', labelHi: 'फोटो से पीडीएफ कनवर्टर' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Value Reassurance Grid Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12 mb-12 border-b border-slate-800/80">
          
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">{lang === 'hi' ? 'घर बैठे 100% काम' : '100% Home Service'}</h4>
              <p className="text-slate-400 text-xs mt-0.5">{lang === 'hi' ? 'व्हाट्सएप 9412901832 पर फोटो भेजें' : 'Send docs on WhatsApp 9412901832'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">{lang === 'hi' ? 'सुपर फास्ट प्रोसेसिंग' : 'Instant Processing'}</h4>
              <p className="text-slate-400 text-xs mt-0.5">{lang === 'hi' ? 'बिना लाइन लगे डिजिटल डिलीवरी' : 'Verified receipts & PDFs'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">{lang === 'hi' ? 'सुरक्षित UPI भुगतान' : 'Secure UPI Payments'}</h4>
              <p className="text-slate-400 text-xs mt-0.5">{lang === 'hi' ? 'BHIM UPI: 7830842056@okbizaxis' : 'UPI ID: 7830842056@okbizaxis'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">{lang === 'hi' ? '5.0 ⭐ गूगल रेटिंग' : '5.0 ⭐ Google Verified'}</h4>
              <p className="text-slate-400 text-xs mt-0.5">{lang === 'hi' ? '5,000+ संतुष्ट नागरिक व व्यापारी' : '5,000+ happy customers in Khatima'}</p>
            </div>
          </div>

        </div>

        {/* 2. Main Footer Links & Profile Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          
          {/* Brand Story & Address (Col 1-4) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Native Dark Mode Logo */}
            <Logo size="md" theme="dark" />

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              {lang === 'hi'
                ? 'ड्रीम पिक्सल टेक्नोलॉजी (खटीमा) — आपके सभी सरकारी प्रमाण पत्रों, ऑनलाइन फॉर्म्स, सीएससी नागरिक सेवाओं, प्रिंटिंग एवं आधुनिक वेबसाइट निर्माण व डिजिटल मार्केटिंग का अग्रणी केंद्र।'
                : 'Dream Pixel Technology is Khatima’s trusted digital hub for government citizen services, online certificates, entrance exam applications, high-end website development, and business growth.'}
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  <strong className="text-white">Shop:</strong> Melaghat Road, Kanjabag, Khatima, Uttarakhand (262308)
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a 
                  href="tel:9412901832" 
                  className="text-white font-bold hover:text-orange-400 transition-colors"
                >
                  +91 9412901832
                </a>
                <span className="text-slate-600">•</span>
                <a 
                  href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a 
                  href="mailto:dreampixeltechnology@gmail.com" 
                  className="text-slate-400 hover:text-orange-400 transition-colors truncate"
                >
                  dreampixeltechnology@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-slate-400">
                  Mon - Sun: 8:00 AM to 9:00 PM (Daily Open)
                </span>
              </div>
            </div>

            {/* Quick WhatsApp Contact Pill */}
            <div className="pt-2">
              <a
                href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20want%20to%20apply%20from%20home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{lang === 'hi' ? 'व्हाट्सएप पर कागजात भेजें (9412901832)' : 'Chat on WhatsApp: 9412901832'}</span>
              </a>
            </div>
          </div>

          {/* Citizen & Govt Services (Col 5-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-extrabold uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span>{lang === 'hi' ? 'सरकारी व नागरिक सेवाएं' : 'Citizen & Govt Services'}</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {popularGovtServices.map((srv, idx) => (
                <li key={idx}>
                  <Link 
                    href="/services" 
                    prefetch={true}
                    className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-orange-400 transition-colors" />
                    <span>{lang === 'hi' ? srv.labelHi : srv.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Agency & Tech Services (Col 8-10) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-extrabold uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span>{lang === 'hi' ? 'वेबसाइट व डिजिटल मार्केटिंग' : 'Web & Digital Agency'}</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {digitalAgencyServices.map((srv, idx) => (
                <li key={idx}>
                  <Link 
                    href="/services" 
                    prefetch={true}
                    className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" />
                    <span>{lang === 'hi' ? srv.labelHi : srv.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Pages & Free Tools (Col 11-12) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-sm font-extrabold uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              <span>{lang === 'hi' ? 'नेविगेशन' : 'Explore'}</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {quickPages.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    prefetch={true}
                    className={`flex items-center gap-1.5 transition-colors ${
                      link.highlight
                        ? 'text-orange-400 font-bold hover:underline'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 3. Bottom Payment Badges & Copyright Strip */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          
          {/* Payment Chips */}
          <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
            <span className="text-slate-400 font-semibold">{lang === 'hi' ? 'भुगतान माध्यम:' : 'Accepted UPI:'}</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-medium">Google Pay</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-medium">PhonePe</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-medium">Paytm</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-orange-900/60 text-orange-400 font-bold">
              BHIM UPI (7830842056@okbizaxis)
            </span>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right text-slate-400 space-y-0.5">
            <p>© {new Date().getFullYear()} Dream Pixel Technology, Khatima. All rights reserved.</p>
            <p className="text-[11px] text-slate-400">Melaghat Road, Kanjabag, Khatima, Uttarakhand (262308)</p>
          </div>

        </div>

      </div>
    </footer>
  );
}
