'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { SERVICES, TESTIMONIALS, FAQS, ServiceItem } from '@/lib/data';
import ServiceIcon from '@/components/ServiceIcon';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { 
  ArrowRight, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  Zap, 
  Globe, 
  Sparkles,
  MapPin,
  ChevronRight,
  FileCheck,
  Search,
  CheckCircle,
  Calculator,
  Laptop,
  Printer,
  FileBadge,
  QrCode,
  Combine,
  Scissors,
  FileText,
  BrainCircuit,
  PenTool,
  FileSpreadsheet,
  Cpu
} from 'lucide-react';

export default function HomePage() {
  const { lang } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [calculatorService, setCalculatorService] = useState(SERVICES[0].id);

  // Popular & Key Highlighted services
  const featuredServices = SERVICES.filter(s => s.popular).slice(0, 8);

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
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200/70">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-300 text-orange-800 text-xs sm:text-sm font-semibold shadow-xs">
                <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                <span>
                  Khatima&apos;s #1 Fast &amp; Trusted Cyber Cafe &amp; Digital Hub
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Get All <span className="text-orange-600">Cyber Cafe &amp; Digital</span> Services From Home With Instant Delivery!
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Fast &amp; reliable doorstep service in Khatima. Send your document photos via WhatsApp and get your work done without standing in long lines. We accept all online UPI payments.
              </p>

              {/* Instant Search Bar */}
              <div className="relative max-w-xl">
                <div className="relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any service (e.g. Birth Certificate, PAN Card, Ayushman, Website, Khasra)..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-800 text-sm shadow-xs transition-all outline-hidden"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 text-xs font-semibold text-slate-400 hover:text-slate-600 px-2 py-1"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Instant Search Results Dropdown */}
                {filteredSearch.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-200 z-30 overflow-hidden divide-y divide-slate-100">
                    {filteredSearch.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => {
                          setSelectedService(srv);
                          setSearchQuery('');
                        }}
                        className="w-full text-left p-3 hover:bg-orange-50/70 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <ServiceIcon name={srv.iconName} className="w-4 h-4 text-orange-600 shrink-0" />
                          <div>
                            <span className="text-sm font-semibold text-slate-900 block">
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
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/order"
                  id="hero-order-cta"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Order &amp; Pay Online</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20want%20to%20apply%20for%20a%20service"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-cta"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>WhatsApp 9412901832</span>
                </a>
              </div>

              {/* Trust Micro-Bullets */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Home Service (घर बैठे काम)</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Fast WhatsApp Delivery</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>UPI / QR Online Payments</span>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Service Action Hub */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-7 relative overflow-hidden">
                {/* Header of card */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-orange-600 flex items-center justify-center text-white font-bold">
                      DP
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Quick Service Portal
                      </h2>
                      <p className="text-xs text-slate-500">
                        Melaghat Road, Kanjabag, Khatima
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                    🟢 Open Today (8 AM - 9 PM)
                  </span>
                </div>

                {/* Quick 4-box Service Launchpad with Bilingual Cafe Work */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <Link
                    href="/services?cat=govt"
                    prefetch={true}
                    className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/70 hover:bg-blue-100/70 transition-all text-left group"
                  >
                    <FileBadge className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Govt Certificates <span className="block text-[11px] text-blue-700 font-semibold">(सरकारी प्रमाण पत्र)</span>
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1">Birth, PAN, Ration, Domicile</p>
                  </Link>

                  <Link
                    href="/services?cat=digital"
                    prefetch={true}
                    className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-200/70 hover:bg-orange-100/70 transition-all text-left group"
                  >
                    <Globe className="w-6 h-6 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Web &amp; Digital Ads <span className="block text-[11px] text-orange-700 font-semibold">(वेबसाइट व मार्केटिंग)</span>
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1">Websites, Social Media, Reels</p>
                  </Link>

                  <Link
                    href="/services?cat=printing"
                    prefetch={true}
                    className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 hover:bg-emerald-100/70 transition-all text-left group"
                  >
                    <Printer className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Printing &amp; Docs <span className="block text-[11px] text-emerald-700 font-semibold">(प्रिंटिंग व टाइपिंग)</span>
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1">Color Print, Photo, Resume</p>
                  </Link>

                  <Link
                    href="/services?cat=business"
                    prefetch={true}
                    className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200/70 hover:bg-purple-100/70 transition-all text-left group"
                  >
                    <Laptop className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      Business License <span className="block text-[11px] text-purple-700 font-semibold">(बिजनेस व फूड लाइसेंस)</span>
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-1">MSME Udyam, FSSAI Food</p>
                  </Link>
                </div>

                {/* Direct Call / Helpline Box */}
                <div className="p-3.5 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider block">
                      Direct Helpline &amp; WhatsApp:
                    </span>
                    <a href="tel:9412901832" className="text-base font-extrabold text-orange-400 hover:underline">
                      +91 9412901832
                    </a>
                  </div>
                  <a
                    href="https://wa.me/919412901832"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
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

      {/* 2. Banner Ribbon: Large Infinite Slider with Service Logos & Bilingual Titles */}
      <section className="bg-slate-950 text-white py-5 sm:py-6 border-y border-slate-800/90 shadow-md relative overflow-hidden">
        {/* Subtle radial glow accents */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

        <div className="flex items-center justify-between gap-4 mb-3 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-orange-400" />
              Services (हमारी मुख्य सेवाएं)
            </span>
          </div>

          <Link 
            href="/services" 
            prefetch={true}
            className="text-xs sm:text-sm font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1 transition-colors group"
          >
            <span>Explore All Services</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Continuous Smooth Infinite Marquee Slider */}
        <div className="w-full overflow-hidden relative">
          <div className="animate-marquee flex items-center gap-4 py-1">
            {[...SERVICES, ...SERVICES].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedService(item)}
                className="group flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-orange-500/60 transition-all duration-200 text-left shrink-0 shadow-sm cursor-pointer hover:shadow-orange-950/20 active:scale-95"
              >
                {/* Service Logo / Icon */}
                <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors shrink-0">
                  <ServiceIcon name={item.iconName} className="w-4 h-4" />
                </div>

                {/* Service Name & Hindi Translation */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-orange-300 transition-colors whitespace-nowrap">
                      {item.titleEn}
                    </span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded font-semibold border border-emerald-800/50 whitespace-nowrap">
                      {item.priceEstimate}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 group-hover:text-slate-300 font-medium whitespace-nowrap">
                    {item.titleHi}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Four-Step "Doorstep Service" Process */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
              Doorstep Experience (घर बैठे सुविधा)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Get Your Work Done in 4 Easy Steps
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              No need to waste hours traveling or standing in crowded lines. Complete everything from your mobile!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white font-bold flex items-center justify-center text-lg mb-4 shadow-sm">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Choose Service
              </h3>
              <span className="text-xs text-orange-600 font-semibold mb-1.5">(सेवा चुनें)</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Select your certificate, PAN, govt form, website design, or printing requirement.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-bold flex items-center justify-center text-lg mb-4 shadow-sm">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Send Documents
              </h3>
              <span className="text-xs text-orange-600 font-semibold mb-1.5">(कागजात भेजें)</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Send clear photos of your required documents to WhatsApp <strong>9412901832</strong>.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-bold flex items-center justify-center text-lg mb-4 shadow-sm">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Pay Online via UPI
              </h3>
              <span className="text-xs text-orange-600 font-semibold mb-1.5">(ऑनलाइन भुगतान)</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay securely using Google Pay, PhonePe, Paytm, or direct QR code scan.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-bold flex items-center justify-center text-lg mb-4 shadow-sm">
                4
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Instant Delivery
              </h3>
              <span className="text-xs text-orange-600 font-semibold mb-1.5">(घर बैठे प्राप्ति)</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receive your verified PDF on WhatsApp/Email or collect the physical copy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. NEW SHOWCASE: 33+ Real Online PDF & AI Intelligence Tools Suite */}
      <section className="py-14 sm:py-20 bg-slate-950 text-white relative overflow-hidden border-y border-slate-800">
        {/* Glow Backdrops */}
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Free Online Browser Suite</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                33+ Real PDF &amp; Document AI Tools (ऑनलाइन टूल्स)
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                Zero uploads to external servers. Merge, split, compress, convert Office files, sign with touch screen, and summarize documents with Gemini 3.7 AI right in your browser.
              </p>
            </div>

            <Link
              href="/tools"
              prefetch={true}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-bold shadow-lg shadow-orange-600/30 transition-all shrink-0"
            >
              <span>Launch All 33+ Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Quick Launch Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                id: 'merge-pdf',
                title: 'Merge PDF',
                titleHi: 'पीडीएफ मर्ज करें',
                desc: 'Combine 2+ PDFs in custom sequence into one file.',
                icon: Combine,
                badge: 'Popular',
                color: 'from-orange-500 to-amber-500',
              },
              {
                id: 'compress-pdf',
                title: 'Compress PDF',
                titleHi: 'साइज कम करें (KB)',
                desc: 'Reduce PDF file size for govt portals & email.',
                icon: Scissors,
                badge: 'Fast',
                color: 'from-emerald-500 to-teal-500',
              },
              {
                id: 'word-to-pdf',
                title: 'Word to PDF',
                titleHi: 'वर्ड से पीडीएफ',
                desc: 'Convert DOCX documents into clean printable PDF.',
                icon: FileText,
                badge: 'DOCX',
                color: 'from-blue-500 to-indigo-600',
              },
              {
                id: 'sign-pdf',
                title: 'Sign PDF',
                titleHi: 'डिजिटल साइन करें',
                desc: 'Draw touchscreen signature and stamp onto PDF.',
                icon: PenTool,
                badge: 'Touch Pad',
                color: 'from-cyan-500 to-blue-600',
              },
              {
                id: 'excel-to-pdf',
                title: 'Excel to PDF',
                titleHi: 'एक्सेल से पीडीएफ',
                desc: 'Convert spreadsheets & CSV into formatted tables.',
                icon: FileSpreadsheet,
                badge: 'SheetJS',
                color: 'from-green-600 to-emerald-700',
              },
              {
                id: 'ocr-pdf',
                title: 'OCR Text Extract',
                titleHi: 'फोटो से टेक्स्ट निकालें',
                desc: 'In-browser Hindi & English OCR for scanned docs.',
                icon: Cpu,
                badge: 'AI OCR',
                color: 'from-violet-600 to-purple-600',
              },
              {
                id: 'ai-summarizer',
                title: 'AI Document Summarizer',
                titleHi: 'जेमिनी एआई सारांश',
                desc: 'Executive summaries & key bullet points with Gemini 3.7.',
                icon: BrainCircuit,
                badge: 'Gemini AI',
                color: 'from-rose-500 to-orange-500',
              },
              {
                id: 'protect-pdf',
                title: 'Protect & Lock',
                titleHi: 'पासवर्ड सुरक्षा',
                desc: 'Encrypt private PDFs with strong password locks.',
                icon: ShieldCheck,
                badge: 'AES Lock',
                color: 'from-slate-700 to-slate-900',
              },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.id}
                  href={`/tools`}
                  prefetch={true}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/60 hover:bg-slate-900 transition-all flex flex-col justify-between group shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-800 text-orange-400 border border-slate-700">
                        {t.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                        {t.title}
                      </h4>
                      <p className="text-xs text-orange-400/90 font-medium">
                        {t.titleHi}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {t.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-orange-300">
                    <span>Open in Suite</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Cyber Cafe Services Grid (Bilingual English & Hindi) */}
      <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
                Highlighted Cyber Cafe &amp; Digital Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Our Most Requested Services (लोकप्रिय सेवाएं)
              </h2>
            </div>
            <Link
              href="/services"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((service) => {
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200/80 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <ServiceIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {service.priceEstimate}
                      </span>
                    </div>

                    {/* Bilingual Service Title */}
                    <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-orange-600 transition-colors">
                      {service.titleEn}
                    </h3>
                    <p className="text-xs text-orange-600 font-semibold mb-2">
                      {service.titleHi}
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {service.descriptionEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-orange-600" />
                        {service.turnaroundEn}
                      </span>
                      <span className="font-semibold text-emerald-700">
                        Home Delivery
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => setSelectedService(service)}
                        className="w-full py-2 px-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-center"
                      >
                        Check Docs
                      </button>

                      <Link
                        href={`/order?service=${service.id}`}
                        prefetch={true}
                        className="w-full py-2 px-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors text-center inline-flex items-center justify-center gap-1"
                      >
                        <span>Apply Online</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Service Cost & Time Estimator */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Transparent Rate Calculator</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Check Service Fee &amp; Turnaround Time Instantly
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed">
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
                <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                      <ServiceIcon name={selectedCalcService.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {selectedCalcService.titleEn}
                      </h3>
                      <p className="text-xs text-orange-400 font-semibold">
                        {selectedCalcService.titleHi}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700">
                      <span className="text-[11px] text-slate-400 block mb-1">
                        Estimated Fee (शुल्क)
                      </span>
                      <span className="text-lg font-extrabold text-orange-400">
                        {selectedCalcService.priceEstimate}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700">
                      <span className="text-[11px] text-slate-400 block mb-1">
                        Turnaround Time (समय)
                      </span>
                      <span className="text-sm font-bold text-emerald-400">
                        {selectedCalcService.turnaroundEn} ({selectedCalcService.turnaroundHi})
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
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. Google Reviews & Testimonials Section */}
      <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/80">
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
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Customer Reviews &amp; Google Ratings
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Trusted by 5,000+ citizens &amp; local shop owners across Khatima, Tanakpur, and Sitarganj.
              </p>
            </div>

            <Link
              href="/reviews"
              prefetch={true}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold shadow-xs hover:shadow transition-all shrink-0"
            >
              <QrCode className="w-4 h-4 text-[#4285F4]" />
              <span>Scan Google Review QR</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">Google Verified</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic mb-4">
                    &ldquo;{t.reviewEn}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.location}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-orange-50 text-orange-700">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick banner below testimonials linking to /reviews */}
          <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-blue-200 flex items-center justify-center text-[#4285F4] font-black text-lg shrink-0">
                G
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  Have you availed any service from Dream Pixel Technology?
                </h4>
                <p className="text-[11px] text-slate-600">
                  Scan our official Google QR code or leave a 5-star rating on Google Maps in under 30 seconds!
                </p>
              </div>
            </div>

            <Link
              href="/reviews"
              prefetch={true}
              className="px-4 py-2 rounded-xl bg-[#4285F4] hover:bg-blue-600 text-white text-xs font-bold shadow-xs transition-colors shrink-0"
            >
              Rate Us on Google
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Call To Action Footer Banner */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black">
              Need Any Govt Form, Certificate, or Custom Website?
            </h2>
            <p className="text-orange-100 text-sm max-w-xl">
              Call or WhatsApp now on <strong>9412901832</strong> • Melaghat Road, Kanjabag, Khatima (Uttarakhand)
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:9412901832"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-orange-400" />
              <span>+91 9412901832</span>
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
