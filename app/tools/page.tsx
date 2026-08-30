'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { TOOLS_DATA, TOOL_CATEGORIES } from '@/lib/tools-data';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  FileStack,
  Layers,
  Minimize2,
  Camera,
  FileBadge,
  Sliders,
  Scissors,
  RefreshCw,
  QrCode,
  Combine,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  Search,
  CheckCircle2,
  ExternalLink,
  Printer,
  ChevronRight,
  Smartphone,
  Lock,
  CreditCard,
  BookOpen
} from 'lucide-react';

function ToolIcon({ iconName, className }: { iconName: string; className?: string }) {
  switch (iconName) {
    case 'Combine':
      return <Combine className={className} />;
    case 'FileStack':
      return <FileStack className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Minimize2':
      return <Minimize2 className={className} />;
    case 'Camera':
      return <Camera className={className} />;
    case 'FileBadge':
      return <FileBadge className={className} />;
    case 'Sliders':
      return <Sliders className={className} />;
    case 'Scissors':
      return <Scissors className={className} />;
    case 'RefreshCw':
      return <RefreshCw className={className} />;
    case 'QrCode':
      return <QrCode className={className} />;
    case 'CreditCard':
      return <CreditCard className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    default:
      return <FileText className={className} />;
  }
}

export default function ToolsHubPage() {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter tools based on category and search query
  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesCategory =
        selectedCategory === 'all' || tool.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch =
        tool.nameEn.toLowerCase().includes(q) ||
        tool.nameHi.toLowerCase().includes(q) ||
        tool.shortDescEn.toLowerCase().includes(q) ||
        tool.shortDescHi.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* 1. Header Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-14 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? '100% निशुल्क ऑनलाइन डिजिटल टूल्स' : '100% Free & In-Browser Tools'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white"
          >
            {lang === 'hi' ? 'स्मार्ट साइबर कैफे टूल्स हब' : 'Citizen Digital Tools Suite'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            {lang === 'hi'
              ? 'पीडीएफ मर्ज, फोटो रीसाइज, पासपोर्ट शीट, सरकारी नौकरी फॉर्म फोटो कंप्रेसर व क्यूआर कोड जनरेटर — बिना किसी रजिस्ट्रेशन या डेटा अपलोड के सुरक्षित उपयोग करें।'
              : 'Merge PDF, resize exam photos, generate passport sheets, clean scans and create UPI payment QR codes. Fast, private, and 100% processed in your browser.'}
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl mx-auto pt-2"
          >
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'टूल खोजें (जैसे: PDF, Passport, SSC Resize, QR...)'
                    : 'Search tools (e.g. PDF Merge, Passport Photo, SSC Resize, QR...)'
                }
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-white placeholder:text-slate-400 font-medium text-sm outline-hidden focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all shadow-inner"
              />
            </div>
          </motion.div>

          {/* Privacy & Speed Badges */}
          <div className="flex flex-wrap justify-center items-center gap-6 pt-3 text-xs text-slate-300 font-semibold">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Zero Server Upload</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-orange-400" />
              <span>Instant Offline Engine</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-blue-400" />
              <span>100% Private &amp; Secure</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tool Categories Filter Bar */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 min-w-max">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1 hidden sm:inline">
              {lang === 'hi' ? 'श्रेणियां:' : 'Categories:'}
            </span>
            {TOOL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80'
                  }`}
                >
                  {lang === 'hi' ? cat.nameHi : cat.nameEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Tools Grid (Cards with detailed metadata and direct dedicated page navigation) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            {lang === 'hi'
              ? `उपलब्ध टूल्स (${filteredTools.length})`
              : `Available Tools (${filteredTools.length})`}
          </span>

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-orange-600 font-semibold hover:underline cursor-pointer"
            >
              {lang === 'hi' ? 'सर्च हटाएं' : 'Clear Search'}
            </button>
          )}
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool, index) => {
              return (
                <motion.div
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-white rounded-3xl border border-slate-200/90 hover:border-orange-500/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                >
                  {/* Card Top */}
                  <div className="p-6 sm:p-7 space-y-4">
                    {/* Header Row: Icon, Category & Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <ToolIcon iconName={tool.iconName} className="w-7 h-7" />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200">
                          {lang === 'hi' ? tool.categoryLabelHi : tool.categoryLabelEn}
                        </span>
                        <span className="text-[10px] font-extrabold text-orange-600 uppercase tracking-wider">
                          {tool.badge}
                        </span>
                      </div>
                    </div>

                    {/* Titles */}
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                        {lang === 'hi' ? tool.nameHi : tool.nameEn}
                      </h2>
                      <p className="text-xs text-slate-500 font-semibold">
                        {lang === 'hi' ? tool.nameEn : tool.nameHi}
                      </p>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {lang === 'hi' ? tool.shortDescHi : tool.shortDescEn}
                    </p>

                    {/* Key Highlights list */}
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      {(lang === 'hi' ? tool.keyFeaturesHi : tool.keyFeaturesEn)
                        .slice(0, 2)
                        .map((feat, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs text-slate-600 font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA Link -> Opens Dedicated Tool Page */}
                  <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'hi' ? 'सुरक्षित ब्राउज़र टूल' : 'In-Browser Safe'}</span>
                    </span>

                    <Link
                      href={`/tools/${tool.id}`}
                      className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all inline-flex items-center gap-1.5 group-hover:gap-2"
                    >
                      <span>{lang === 'hi' ? 'टूल खोलें' : 'Open Tool'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty state if search returns nothing */}
        {filteredTools.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <Search className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'hi' ? 'कोई टूल नहीं मिला' : 'No tools matched your search'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'hi'
                ? 'कृपया अलग शब्द खोजें या सभी श्रेणियों को रीसेट करें।'
                : 'Try searching with different keywords or reset category filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 bg-orange-600 text-white text-xs font-bold rounded-xl"
            >
              {lang === 'hi' ? 'सभी टूल्स देखें' : 'Reset Filters'}
            </button>
          </div>
        )}

        {/* 4. Bottom Cyber Cafe Assistance Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">
              Khatima Doorstep &amp; WhatsApp Service
            </span>
            <h3 className="text-2xl font-black">
              {lang === 'hi' ? 'दस्तावेज तैयार हैं और प्रिंट या फॉर्म भरवाना है?' : 'Need Instant Color Print or Online Form Filing?'}
            </h3>
            <p className="text-sm text-orange-100 max-w-xl">
              {lang === 'hi'
                ? 'व्हाट्सएप 9412901832 पर पीडीएफ या फोटो भेजें और तैयार प्रिंट घर बैठे प्राप्त करें।'
                : 'Send your generated PDF or photos directly to WhatsApp 9412901832 for instant printing and doorstep delivery in Khatima.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20need%20assistance%20with%20printing%20documents"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-sm shadow-md inline-flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4" />
              <span>Send on WhatsApp</span>
            </a>

            <Link
              href="/order"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-orange-700 font-bold text-sm shadow-md inline-flex items-center gap-2"
            >
              <span>Order &amp; Pay Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}
