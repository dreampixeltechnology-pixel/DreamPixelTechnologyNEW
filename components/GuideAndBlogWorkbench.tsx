'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, GuideArticle } from '@/lib/guides-blog-data';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Search,
  CheckCircle2,
  Share2,
  Printer,
  Sparkles,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  ChevronDown,
  Layers,
  FileCheck,
  Zap,
  Info,
  X,
  MessageSquare
} from 'lucide-react';

interface GuideAndBlogWorkbenchProps {
  onSuccess?: () => void;
}

export default function GuideAndBlogWorkbench({ onSuccess }: GuideAndBlogWorkbenchProps) {
  const { lang } = useLanguage();

  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<GuideArticle | null>(null);

  const filteredArticles = useMemo(() => {
    return GUIDE_ARTICLES.filter((art) => {
      const matchCat = selectedCat === 'all' || art.category === selectedCat;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCat;

      const matchSearch =
        art.titleEn.toLowerCase().includes(q) ||
        art.titleHi.toLowerCase().includes(q) ||
        art.summaryEn.toLowerCase().includes(q) ||
        art.summaryHi.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [selectedCat, searchQuery]);

  const handleShareWhatsApp = (art: GuideArticle) => {
    const title = lang === 'hi' ? art.titleHi : art.titleEn;
    const summary = lang === 'hi' ? art.summaryHi : art.summaryEn;
    const text = `📌 *${title}*\n\n${summary}\n\n👉 *Read complete guide & free tools at:* https://dreampixeltechnology.in/tools/guide-and-blog`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* 1. Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'गाइड या विषय खोजें (उदा. आय प्रमाण पत्र, SSC फोटो, PVC कार्ड, आधार)...'
                : 'Search guides or topics (e.g. Income Certificate, SSC photo, PVC card, Aadhaar)...'
            }
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:border-orange-500 focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {GUIDE_CATEGORIES.map((cat) => {
            const isSelected = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {lang === 'hi' ? cat.nameHi : cat.nameEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Guide Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-orange-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-orange-50 text-orange-700 border border-orange-200/60 text-[10px] font-bold uppercase tracking-wider">
                  {lang === 'hi' ? art.categoryLabelHi : art.categoryLabelEn}
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {art.readTime}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                {lang === 'hi' ? art.titleHi : art.titleEn}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {lang === 'hi' ? art.summaryHi : art.summaryEn}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveArticle(art)}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Full Guide'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleShareWhatsApp(art)}
                title="Share on WhatsApp"
                className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold inline-flex items-center gap-1 transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="text-[11px] hidden sm:inline">WhatsApp</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/80">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-orange-100 text-orange-800 text-[10px] font-extrabold uppercase">
                      {lang === 'hi' ? activeArticle.categoryLabelHi : activeArticle.categoryLabelEn}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {activeArticle.readTime} • {activeArticle.publishedDate}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {lang === 'hi' ? activeArticle.titleHi : activeArticle.titleEn}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="p-2 rounded-full bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
                {/* Summary Banner */}
                <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 text-slate-800 flex items-start gap-3">
                  <Info className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <p className="font-medium">
                    {lang === 'hi' ? activeArticle.summaryHi : activeArticle.summaryEn}
                  </p>
                </div>

                {/* Recommended Tool CTA */}
                {activeArticle.recommendedToolId && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                    <div className="space-y-1 text-center sm:text-left">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-400">
                        {lang === 'hi' ? 'संबंधित मुफ्त ऑनलाइन टूल' : 'Recommended Online Tool'}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {activeArticle.recommendedToolName}
                      </h4>
                    </div>

                    <Link
                      href={`/tools/${activeArticle.recommendedToolId}`}
                      onClick={() => setActiveArticle(null)}
                      className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'टूल अभी खोलें' : 'Open Free Tool'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

                {/* Document Checklist (if available) */}
                {activeArticle.checklist && (
                  <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
                    <h3 className="text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-emerald-600" />
                      <span>{lang === 'hi' ? activeArticle.checklist.titleHi : activeArticle.checklist.titleEn}</span>
                    </h3>
                    <ul className="space-y-2">
                      {(lang === 'hi' ? activeArticle.checklist.itemsHi : activeArticle.checklist.itemsEn).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-800 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Content Sections */}
                <div className="space-y-6">
                  {activeArticle.sections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 border-l-3 border-orange-600 pl-3">
                        {lang === 'hi' ? sec.headingHi : sec.headingEn}
                      </h3>
                      <div className="space-y-2 pl-3">
                        {(lang === 'hi' ? sec.contentHi : sec.contentEn).map((p, pIdx) => (
                          <p key={pIdx} className="text-slate-600 leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>

                      {sec.tipEn && (
                        <div className="ml-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium">
                          💡 <strong>Tip:</strong> {lang === 'hi' ? sec.tipHi : sec.tipEn}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* FAQs */}
                {activeArticle.faqs && activeArticle.faqs.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-orange-600" />
                      <span>{lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}</span>
                    </h3>
                    <div className="space-y-2.5">
                      {activeArticle.faqs.map((faq, fIdx) => (
                        <div key={fIdx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                          <h4 className="text-xs font-bold text-slate-900">
                            {lang === 'hi' ? faq.qHi : faq.qEn}
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {lang === 'hi' ? faq.aHi : faq.aEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleShareWhatsApp(activeArticle)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'व्हाट्सएप पर शेयर करें' : 'Share via WhatsApp'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'प्रिंट / सेव PDF' : 'Print / Save PDF'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
