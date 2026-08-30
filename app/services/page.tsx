'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/lib/language-context';
import { CATEGORIES, SERVICES, ServiceItem } from '@/lib/data';
import ServiceIcon from '@/components/ServiceIcon';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { 
  Search, 
  Filter, 
  Clock, 
  IndianRupee, 
  FileCheck2, 
  MessageCircle, 
  CreditCard, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Sparkles
} from 'lucide-react';

function ServicesContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = query === '' || 
      service.titleEn.toLowerCase().includes(query) ||
      service.titleHi.toLowerCase().includes(query) ||
      service.descriptionEn.toLowerCase().includes(query) ||
      service.descriptionHi.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white via-slate-50 to-slate-100/70 border-b border-slate-200/80 pt-10 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center max-w-3xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              Complete Service Catalog &amp; Rate Card
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Cyber Cafe &amp; Digital Services (सभी सेवाएं)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto">
              Citizen E-governance certificates, job forms, ration cards to modern web development, digital branding, and online payments. Click any service to read its detailed SEO guide and rules!
            </p>
          </motion.div>

          {/* Search bar inside header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative max-w-xl mx-auto mt-6"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any service in English or Hindi (e.g. PAN Card, जन्म प्रमाण पत्र, Website, राशन)..."
              className="w-full pl-12 pr-16 py-3.5 rounded-2xl border border-slate-300 focus:border-orange-500 focus:ring-3 focus:ring-orange-200/50 bg-white text-slate-900 text-sm shadow-sm outline-hidden transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Category Pills with Bilingual Labels */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-sm ring-2 ring-orange-400/40'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <ServiceIcon name={cat.icon} className="w-4 h-4" />
                <span>{cat.nameEn} <span className="opacity-80 text-xs">({cat.nameHi})</span></span>
              </button>
            );
          })}
        </div>

        {/* Results Count & Home Service Note */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Showing {filteredServices.length} cyber cafe &amp; digital services
          </p>

          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Home Service (घर बैठे काम) &amp; UPI Payment Available</span>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
            <p className="text-slate-500 text-sm">
              No service found matching your search. Try searching another keyword.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-bold text-orange-600 hover:underline"
            >
              Reset filters (सभी सेवाएं दिखाएं)
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredServices.map((service) => {
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={service.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-lg hover:border-orange-400 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Row: Icon + Price Tag + Article Guide Link */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <Link
                          href={`/services/${service.id}`}
                          className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-xs"
                        >
                          <ServiceIcon name={service.iconName} className="w-6 h-6" />
                        </Link>
                        <div className="text-right flex items-center gap-1.5">
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 block">
                            {service.priceEstimate}
                          </span>
                        </div>
                      </div>

                      {/* Bilingual Service Title */}
                      <Link href={`/services/${service.id}`} className="block group-hover:text-orange-600 transition-colors">
                        <h3 className="text-base font-bold text-slate-900 leading-snug">
                          {service.titleEn}
                        </h3>
                        <p className="text-xs text-orange-600 font-semibold mt-0.5 mb-2">
                          {service.titleHi}
                        </p>
                      </Link>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                        {service.descriptionEn}
                      </p>

                      {/* Quick Document preview (Bilingual) */}
                      {service.requiredDocsEn && service.requiredDocsEn.length > 0 && (
                        <div className="bg-slate-50 rounded-xl p-2.5 mb-4 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                            Key Documents (जरूरी कागजात):
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {service.requiredDocsEn.slice(0, 2).map((d, i) => (
                              <span key={i} className="text-[10px] font-medium bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">
                                {d}
                              </span>
                            ))}
                            {service.requiredDocsEn.length > 2 && (
                              <span className="text-[10px] font-semibold text-orange-600 self-center">
                                +{service.requiredDocsEn.length - 2} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Row Actions */}
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3.5 h-3.5 text-orange-600" />
                          <span>{service.turnaroundEn}</span>
                        </span>
                        
                        <Link
                          href={`/services/${service.id}`}
                          className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 hover:underline"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Read Full Guide</span>
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`https://wa.me/919412901832?text=Hello%20Dream%20Pixel,%20I%20want%20to%20apply%20for%20${encodeURIComponent(service.titleEn)}%20(${encodeURIComponent(service.titleHi)})`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>WhatsApp</span>
                        </a>

                        <Link
                          href={`/services/${service.id}`}
                          prefetch={true}
                          className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1 transition-all shadow-xs"
                        >
                          <span>Explore Guide</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading services...</div>}>
      <ServicesContent />
    </Suspense>
  );
}
