'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { SERVICES, TESTIMONIALS, ServiceItem } from '@/lib/data';
import { TOOLS_DATA } from '@/lib/tools-data';
import ServiceIcon from '@/components/ServiceIcon';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  MapPin, 
  ChevronRight, 
  Search, 
  CheckCircle, 
  Calculator, 
  Laptop, 
  Printer, 
  FileBadge, 
  QrCode,
  FileCheck,
  Star,
  ExternalLink,
  PhoneCall
} from 'lucide-react';

const QUICK_TAGS = [
  { label: 'PAN Card', id: 'pan-card' },
  { label: 'Income Certificate (आय)', id: 'income-certificate' },
  { label: 'Domicile (मूल निवास)', id: 'domicile-certificate' },
  { label: 'Ayushman Card (आयुष्मान)', id: 'ayushman-card' },
  { label: 'Khasra Khatauni (भूलेख)', id: 'khasra-khatauni' },
  { label: 'Online Exam Forms', id: 'all-online-forms' },
  { label: 'Website Design', id: 'website-development' },
];

type CategoryFilter = 'all' | 'popular' | 'govt' | 'digital' | 'printing' | 'business';

export default function HomePage() {
  const { lang } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('popular');
  const [calculatorService, setCalculatorService] = useState(SERVICES[0].id);

  // Filter services by category or popular
  const displayedServices = SERVICES.filter(s => {
    if (activeCategory === 'popular') return s.popular;
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  const filteredSearch = searchQuery.trim() === '' 
    ? [] 
    : SERVICES.filter(s => 
        s.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.titleHi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.descriptionHi.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6);

  const selectedCalcService = SERVICES.find(s => s.id === calculatorService) || SERVICES[0];

  return (
    <div className="w-full bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* 1. Modern High-Impact Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-slate-50 pt-8 pb-16 lg:pt-14 lg:pb-22 border-b border-slate-200/80">
        {/* Subtle ambient lighting blurs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-300/15 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200 text-orange-900 text-xs sm:text-sm font-bold shadow-2xs">
                <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                <span>
                  {lang === 'hi'
                    ? 'खटीमा का #1 विश्वसनीय साइबर कैफे एवं डिजिटल टेक हब'
                    : "Khatima's #1 Trusted Cyber Cafe & Digital Tech Hub"}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {lang === 'hi' ? (
                  <>
                    घर बैठे सभी <span className="text-orange-600">सरकारी प्रमाण पत्र, फॉर्म्स व टेक सेवाएं</span> तुरंत पाएं!
                  </>
                ) : (
                  <>
                    Get All <span className="text-orange-600">Cyber Cafe &amp; Digital Services</span> From Home With Instant Delivery!
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                {lang === 'hi'
                  ? 'लंबी लाइनों से छुटकारा। घर बैठे व्हाट्सएप (9412901832) पर डाक्यूमेंट्स भेजें, ऑनलाइन UPI (7830842056@okbizaxis) से भुगतान करें और डिजिटल पीडीएफ व प्रिंट अपने मोबाइल पर प्राप्त करें।'
                  : 'Fast & verified doorstep service in Khatima. Send your documents on WhatsApp 9412901832, pay securely via online UPI (7830842056@okbizaxis), and get verified digital delivery.'}
              </p>

              {/* Modern Search Bar with Dropdown Suggestions */}
              <div className="relative max-w-xl">
                <div className="relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'खोजें: जन्म प्रमाण पत्र, पैन कार्ड, आयुष्मान, भूलेख, वेबसाइट...'
                        : 'Search service (e.g. Birth Certificate, PAN Card, Ayushman, Website)...'
                    }
                    className="w-full pl-12 pr-14 py-3.5 rounded-2xl border-2 border-slate-200 hover:border-slate-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 bg-white text-slate-900 text-sm font-medium shadow-xs transition-all outline-hidden"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 text-xs font-bold text-slate-400 hover:text-slate-700 px-2 py-1 bg-slate-100 rounded-lg"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Instant Search Results Dropdown */}
                {filteredSearch.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 z-30 overflow-hidden divide-y divide-slate-100 animate-in fade-in slide-in-from-top-2 duration-150">
                    {filteredSearch.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => {
                          setSelectedService(srv);
                          setSearchQuery('');
                        }}
                        className="w-full text-left p-3.5 hover:bg-orange-50/80 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                            <ServiceIcon name={srv.iconName} className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-900 block">
                              {srv.titleEn}
                            </span>
                            <span className="text-xs text-slate-500 font-medium block">
                              {srv.titleHi}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-orange-600 font-bold shrink-0">{srv.priceEstimate}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Quick Service Tags */}
                <div className="flex items-center gap-1.5 flex-wrap pt-2.5">
                  <span className="text-xs text-slate-500 font-semibold">{lang === 'hi' ? 'लोकप्रिय:' : 'Popular:'}</span>
                  {QUICK_TAGS.map((tag) => (
                    <button
                      key={tag.id}
                      onClick={() => {
                        const target = SERVICES.find(s => s.id === tag.id);
                        if (target) setSelectedService(target);
                      }}
                      className="text-[11px] font-semibold text-slate-600 bg-white hover:bg-orange-50 hover:text-orange-600 px-2.5 py-1 rounded-lg border border-slate-200/80 transition-colors"
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Call-to-Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/order"
                  id="hero-order-cta"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>{lang === 'hi' ? 'ऑनलाइन आर्डर व पेमेंट' : 'Order & Pay Online'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20want%20to%20apply%20for%20a%20service"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-cta"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>WhatsApp (9412901832)</span>
                </a>

                <a
                  href="tel:9412901832"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-orange-600" />
                  <span>Call: 9412901832</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Home Service (घर बैठे काम)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Instant WhatsApp Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>UPI Pay (7830842056@okbizaxis)</span>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Action Launch Hub */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200/90 p-6 sm:p-7 relative overflow-hidden space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-600 to-amber-600 flex items-center justify-center text-white font-black text-sm shadow-xs">
                      DP
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                        Dream Pixel Hub
                      </h2>
                      <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-orange-600" />
                        <span>Melaghat Road, Kanjabag, Khatima</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                    🟢 Open (8 AM - 9 PM)
                  </span>
                </div>

                {/* 4 Launch Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/services?cat=govt"
                    prefetch={true}
                    className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all text-left group"
                  >
                    <FileBadge className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Govt Certificates
                    </h3>
                    <p className="text-[11px] text-blue-700 font-semibold mt-0.5">सरकारी प्रमाण पत्र</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Birth, PAN, Income, Ration</span>
                  </Link>

                  <Link
                    href="/services?cat=digital"
                    prefetch={true}
                    className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-100 hover:border-orange-300 hover:bg-orange-50 transition-all text-left group"
                  >
                    <Laptop className="w-6 h-6 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Web &amp; Digital Tech
                    </h3>
                    <p className="text-[11px] text-orange-700 font-semibold mt-0.5">वेबसाइट व डिजिटल एड्स</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Custom Sites, SEO, Marketing</span>
                  </Link>

                  <Link
                    href="/services?cat=printing"
                    prefetch={true}
                    className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50 transition-all text-left group"
                  >
                    <Printer className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Printing &amp; Docs
                    </h3>
                    <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">प्रिंटिंग व डाक्यूमेंट्स</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Color Print, Photo, Resume</span>
                  </Link>

                  <Link
                    href="/tools"
                    prefetch={true}
                    className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-100 hover:border-purple-300 hover:bg-purple-50 transition-all text-left group"
                  >
                    <Sparkles className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Free PDF &amp; Tools
                    </h3>
                    <p className="text-[11px] text-purple-700 font-semibold mt-0.5">मुफ्त ऑनलाइन टूल्स</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Compress PDF, QR, Resizer</span>
                  </Link>
                </div>

                {/* Direct Contact / WhatsApp Strip */}
                <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                      Direct Helpline &amp; WhatsApp:
                    </span>
                    <a href="tel:9412901832" className="text-sm sm:text-base font-black text-orange-400 hover:underline">
                      +91 9412901832
                    </a>
                  </div>
                  <a
                    href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Sleek Live Services Marquee Ticker */}
      <section className="bg-slate-900 text-white py-4 border-y border-slate-800 shadow-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              {lang === 'hi' ? 'प्रमुख ऑनलाइन सेवाएं' : 'Key Online Services & Transparent Rates'}
            </span>
          </div>

          <Link 
            href="/services" 
            prefetch={true}
            className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1 transition-colors"
          >
            <span>{lang === 'hi' ? 'सभी सेवाएं देखें' : 'View All 35+ Services'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Marquee Ticker */}
        <div className="w-full overflow-hidden relative">
          <div className="animate-marquee flex items-center gap-3.5 py-1">
            {[...SERVICES, ...SERVICES].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedService(item)}
                className="group flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700/80 hover:border-orange-500/60 transition-all text-left shrink-0 cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                  <ServiceIcon name={item.iconName} className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white group-hover:text-orange-300 transition-colors whitespace-nowrap">
                    {item.titleEn}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
                    {item.titleHi}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded font-semibold border border-emerald-800/60 whitespace-nowrap ml-1">
                  {item.priceEstimate}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 4-Step Doorstep Process ("घर बैठे काम कैसे होता है?") */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              {lang === 'hi' ? 'घर बैठे डिजिटल सुविधा' : 'Doorstep Digital Experience'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              {lang === 'hi' ? '4 आसान स्टेप्स में घर बैठे काम करवाएं' : 'Get Your Work Done in 4 Simple Steps'}
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-normal">
              {lang === 'hi'
                ? 'बिना दुकान आए और बिना लाइन में लगे, अपने मोबाइल से कुछ ही मिनटों में आवेदन करें!'
                : 'Zero hassle, no long queues. Complete everything directly from your mobile phone!'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 text-center flex flex-col items-center relative hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white font-black flex items-center justify-center text-lg mb-4 shadow-sm">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                {lang === 'hi' ? 'सेवा चुनें' : 'Choose Service'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'प्रमाण पत्र, पैन कार्ड, आयुष्मान, सरकारी फॉर्म या वेबसाइट का चयन करें।'
                  : 'Select your required certificate, PAN, govt exam form, or tech solution.'}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 text-center flex flex-col items-center relative hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-black flex items-center justify-center text-lg mb-4 shadow-sm">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                {lang === 'hi' ? 'व्हाट्सएप पर कागजात भेजें' : 'Send Docs on WhatsApp'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi' ? (
                  <>
                    दस्तावेजों की फोटो सीधे व्हाट्सएप <strong>9412901832</strong> पर भेजें।
                  </>
                ) : (
                  <>
                    Send clear photos of documents to WhatsApp <strong>9412901832</strong>.
                  </>
                )}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 text-center flex flex-col items-center relative hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-black flex items-center justify-center text-lg mb-4 shadow-sm">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                {lang === 'hi' ? 'ऑनलाइन UPI भुगतान' : 'Pay Online via UPI'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi' ? (
                  <>
                    Google Pay, PhonePe, Paytm या UPI (<strong>7830842056@okbizaxis</strong>) से भुगतान करें।
                  </>
                ) : (
                  <>
                    Pay safely via GPay, PhonePe, Paytm or UPI (<strong>7830842056@okbizaxis</strong>).
                  </>
                )}
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 text-center flex flex-col items-center relative hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center text-lg mb-4 shadow-sm">
                4
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                {lang === 'hi' ? 'तुरंत डिजिटल डिलीवरी' : 'Instant Verified Delivery'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'सत्यापित डिजिटल रसीद व पीडीएफ तुरंत फोन पर पाएं या तैयार प्रिंट प्राप्त करें।'
                  : 'Receive verified acknowledgement receipt & PDF on your phone or collect ready print.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Categorized Services Showcase with Interactive Filter Tabs */}
      <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header & Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
                {lang === 'hi' ? 'सभी प्रमुख नागरिक व टेक सेवाएं' : 'Citizen & Digital Services Catalogue'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {lang === 'hi' ? 'हमारी सेवाएं एवं शुल्क विवरण' : 'Explore Services & Transparent Rates'}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setActiveCategory('popular')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === 'popular'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                ⭐ {lang === 'hi' ? 'लोकप्रिय' : 'Popular'}
              </button>

              <button
                onClick={() => setActiveCategory('govt')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === 'govt'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                🏛️ {lang === 'hi' ? 'सरकारी प्रमाण पत्र' : 'Govt & Citizen'}
              </button>

              <button
                onClick={() => setActiveCategory('digital')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === 'digital'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                💻 {lang === 'hi' ? 'वेबसाइट व टेक' : 'Web & Digital'}
              </button>

              <button
                onClick={() => setActiveCategory('printing')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === 'printing'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                🖨️ {lang === 'hi' ? 'प्रिंटिंग' : 'Printing'}
              </button>

              <button
                onClick={() => setActiveCategory('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {lang === 'hi' ? 'सभी (All)' : 'View All'}
              </button>
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedServices.slice(0, 8).map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {service.priceEstimate}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug group-hover:text-orange-600 transition-colors">
                    {service.titleEn}
                  </h3>
                  <p className="text-xs text-orange-600 font-semibold mb-2 mt-0.5">
                    {service.titleHi}
                  </p>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {lang === 'hi' ? service.descriptionHi : service.descriptionEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-orange-600" />
                      {service.turnaroundEn}
                    </span>
                    <Link
                      href={`/services/${service.id}`}
                      className="font-bold text-orange-600 hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>Full Guide</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="w-full py-2 px-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-center"
                    >
                      Details
                    </button>

                    <Link
                      href={`/order?service=${service.id}`}
                      prefetch={true}
                      className="w-full py-2 px-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors text-center inline-flex items-center justify-center gap-1 shadow-xs"
                    >
                      <span>Apply</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/services"
              prefetch={true}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm border border-slate-300 shadow-xs hover:shadow transition-all"
            >
              <span>{lang === 'hi' ? 'सभी 35+ सरकारी व टेक सेवाएं देखें' : 'Explore All 35+ Services & Pricing'}</span>
              <ArrowRight className="w-4 h-4 text-orange-600" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Free Citizen Digital Tools Suite (PDF, Photos, QR) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                <span>100% Free &amp; Private Browser Tools</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Citizen Free Digital Tools (मुफ्त ऑनलाइन टूल्स)
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                Zero server upload. Process PDFs, resize exam photos, calculate eligibility, and generate UPI QR codes directly inside your web browser.
              </p>
            </div>
            <Link
              href="/tools"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700 shrink-0"
            >
              <span>Explore All Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS_DATA.slice(0, 6).map((tool) => (
              <div
                key={tool.id}
                className="bg-slate-50/70 hover:bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-orange-500/60 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold">
                      {lang === 'hi' ? tool.categoryLabelHi : tool.categoryLabelEn}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                    {lang === 'hi' ? tool.nameHi : tool.nameEn}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'hi' ? tool.shortDescHi : tool.shortDescEn}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No Upload Safe</span>
                  </span>

                  <Link
                    href={`/tools/${tool.id}`}
                    className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-transform active:scale-95"
                  >
                    <span>Use Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Rate & Turnaround Time Estimator */}
      <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white border border-slate-700 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Transparent Rate Calculator</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  Check Service Fee &amp; Turnaround Time Instantly
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  Dream Pixel Technology maintains 100% transparent pricing with zero hidden charges. Select any service to inspect official fees, turnaround timelines, and place an order.
                </p>

                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Select Cyber Cafe Service (सेवा चुनें):
                  </label>
                  <select
                    value={calculatorService}
                    onChange={(e) => setCalculatorService(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm font-medium focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-hidden"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.titleEn} — {s.titleHi}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Result Preview Box */}
              <div className="lg:col-span-6">
                <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                      <ServiceIcon name={selectedCalcService.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {selectedCalcService.titleEn}
                      </h3>
                      <p className="text-xs text-orange-400 font-semibold">
                        {selectedCalcService.titleHi}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700">
                      <span className="text-[11px] text-slate-400 block mb-1">
                        Estimated Fee (शुल्क)
                      </span>
                      <span className="text-base sm:text-lg font-black text-orange-400">
                        {selectedCalcService.priceEstimate}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700">
                      <span className="text-[11px] text-slate-400 block mb-1">
                        Turnaround Time (समय)
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-emerald-400">
                        {selectedCalcService.turnaroundEn}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <Link
                      href={`/order?service=${selectedCalcService.id}`}
                      prefetch={true}
                      className="flex-1 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold text-center transition-colors shadow-sm"
                    >
                      Order This Service
                    </Link>
                    <a
                      href={`https://wa.me/919412901832?text=Hello%20Dream%20Pixel,%20I%20want%20to%20order%20${encodeURIComponent(selectedCalcService.titleEn)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>WhatsApp (9412901832)</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7. Google Reviews & Social Proof Section */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold uppercase tracking-wider mb-2">
                <span className="flex items-center gap-0.5">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
                <span>Verified 5.0 Star Rating</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Customer Reviews &amp; Google Ratings
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Trusted by 5,000+ citizens &amp; local shop owners across Khatima, Tanakpur, and Sitarganj.
              </p>
            </div>

            <Link
              href="/reviews"
              prefetch={true}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold shadow-2xs hover:shadow transition-all shrink-0"
            >
              <QrCode className="w-4 h-4 text-[#4285F4]" />
              <span>Scan Google Review QR</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-amber-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">Google Verified</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic mb-4">
                    &ldquo;{t.reviewEn}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.location}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200/60">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Call To Action Footer Banner */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black">
              Need Any Govt Form, Certificate, or Custom Website?
            </h2>
            <p className="text-orange-100 text-sm max-w-xl">
              Call or WhatsApp now on <strong>9412901832</strong> • Melaghat Road, Kanjabag, Khatima (Uttarakhand)
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <a
              href="tel:9412901832"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-orange-400" />
              <span>+91 9412901832</span>
            </a>
            <a
              href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition-all inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/order"
              className="px-5 py-3 rounded-xl bg-white hover:bg-orange-50 text-orange-700 text-sm font-bold shadow-md transition-all"
            >
              Order Online
            </Link>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
