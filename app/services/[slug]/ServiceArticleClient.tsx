'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/lib/language-context';
import { ServiceDetailArticle } from '@/lib/services-detail-data';
import { ServiceItem } from '@/lib/data';
import ServiceIcon from '@/components/ServiceIcon';
import {
  ChevronRight,
  Home,
  Clock,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  PhoneCall,
  MapPin,
  Share2,
  Sparkles,
  BookOpen,
  FileCheck2,
  AlertCircle,
  HelpCircle,
  Copy,
  Check,
  ArrowRight,
  Layers,
  Wrench
} from 'lucide-react';

interface Props {
  article: ServiceDetailArticle;
  relatedServices: ServiceItem[];
}

export default function ServiceArticleClient({ article, relatedServices }: Props) {
  const { lang, setLang } = useLanguage();
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;
  const totalDocsCount = article.requiredDocuments.length;
  const progressPercent = totalDocsCount > 0 ? Math.round((completedDocsCount / totalDocsCount) * 100) : 0;

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Namaste Dream Pixel Technology Khatima,\n\nI want to apply for *${article.titleEn}* (*${article.titleHi}*).\n\nPlease guide me with the process, required documents, and home service/processing details.`
  );

  const whatsappUrl = `https://wa.me/919412901832?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* 1. Breadcrumbs & Top Bar */}
      <div className="bg-white border-b border-slate-200/80 sticky top-16 z-20 backdrop-blur-md bg-white/95 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-slate-500 overflow-x-auto scrollbar-none py-0.5">
            <Link href="/" className="hover:text-orange-600 flex items-center gap-1 transition-colors">
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            <Link href="/services" className="hover:text-orange-600 transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            <span className="text-slate-400">{article.categoryLabelEn}</span>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            <span className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-xs">
              {article.titleEn}
            </span>
          </nav>

          {/* Quick Dual Language Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-medium text-slate-500 hidden sm:inline">View in:</span>
            <div className="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold">
              <button
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  lang === 'hi' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिंदी
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  lang === 'en' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Header Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl space-y-4"
          >
            {/* Category & Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-extrabold border border-orange-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'hi' ? article.bannerBadgeHi : article.bannerBadgeEn}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                {lang === 'hi' ? article.categoryLabelHi : article.categoryLabelEn}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto sm:ml-0">
                <BookOpen className="w-3.5 h-3.5" />
                {article.readingTimeMinutes} min read
              </span>
            </div>

            {/* Main Headings (Bilingual) */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === 'hi' ? article.titleHi : article.titleEn}
            </h1>
            <p className="text-base sm:text-xl text-orange-300/90 font-medium">
              {lang === 'hi' ? article.titleEn : article.titleHi}
            </p>

            {/* Excerpt */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl pt-2">
              {lang === 'hi' ? article.heroExcerptHi : article.heroExcerptEn}
            </p>

            {/* Meta Badges Row */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <Clock className="w-4 h-4 text-orange-400" />
                <span>{lang === 'hi' ? article.estimatedTimeHi : article.estimatedTimeEn}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <IndianRupee className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'hi' ? article.feeStructureHi : article.feeStructureEn}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-950/60 text-emerald-300 px-3 py-1.5 rounded-lg border border-emerald-800/60">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Doorstep &amp; Online WhatsApp Service</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Main Content Grid (Article Body + Sticky Sidebar) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Rich Article Body (8 cols) */}
          <main className="lg:col-span-8 space-y-8">
            
            {/* 3.1 Overview Card */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                  <span>{lang === 'hi' ? 'सेवा का विवरण एवं महत्व' : 'Service Overview & Importance'}</span>
                </h2>
                <div className="h-1 w-16 bg-orange-600 rounded-full mt-2" />
              </div>

              <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
                <p className="font-normal text-slate-800">
                  {lang === 'hi' ? article.whatIsItHi : article.whatIsItEn}
                </p>

                {/* Secondary language quote for complete clarity */}
                <div className="p-4 rounded-xl bg-orange-50/70 border-l-4 border-orange-600 text-xs sm:text-sm text-slate-700 italic">
                  <p className="font-semibold text-orange-950 not-italic mb-1">
                    {lang === 'hi' ? 'English Summary:' : 'हिंदी सारांश:'}
                  </p>
                  <p>{lang === 'hi' ? article.whatIsItEn : article.whatIsItHi}</p>
                </div>
              </div>

              {/* Key Benefits List */}
              <div className="pt-2">
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>{lang === 'hi' ? 'यह सेवा क्यों महत्वपूर्ण है?' : 'Key Benefits & Use Cases'}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(lang === 'hi' ? article.importanceHi : article.importanceEn).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-800">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Portal Reference Badge */}
              {article.officialPortalUrl && (
                <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">Official Government Authority</span>
                    <p className="text-sm font-bold text-white mt-0.5">{article.officialPortalName}</p>
                  </div>
                  <a
                    href={article.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold transition-colors shrink-0"
                  >
                    <span>Visit Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.section>

            {/* 3.2 Step-by-Step Application Process (Illustrated Timeline) */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  <Layers className="w-6 h-6 text-orange-600" />
                  <span>{lang === 'hi' ? 'आवेदन प्रक्रिया (Step-by-Step Guide)' : 'Step-by-Step Application Process'}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {lang === 'hi'
                    ? 'घर बैठे या दुकान पर आकर आवेदन करने की पूरी आसान प्रक्रिया।'
                    : 'How we process your application with 100% verification and zero rejection risk.'}
                </p>
                <div className="h-1 w-16 bg-orange-600 rounded-full mt-2" />
              </div>

              <div className="relative border-l-2 border-orange-200 pl-6 sm:pl-8 ml-3 sm:ml-4 space-y-8 py-2">
                {article.processSteps.map((step) => (
                  <div key={step.stepNumber} className="relative group">
                    {/* Stepper Bubble */}
                    <div className="absolute -left-[35px] sm:-left-[43px] top-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-md shadow-orange-500/30 ring-4 ring-white">
                      {step.stepNumber}
                    </div>

                    <div className="space-y-1 bg-slate-50/70 p-4 rounded-xl border border-slate-100 group-hover:border-orange-300 transition-colors">
                      <h4 className="text-base font-bold text-slate-900">
                        {lang === 'hi' ? step.titleHi : step.titleEn}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {lang === 'hi' ? step.descriptionHi : step.descriptionEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 3.3 Interactive Required Documents Checklist */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                    <FileCheck2 className="w-6 h-6 text-orange-600" />
                    <span>{lang === 'hi' ? 'आवश्यक दस्तावेज चेकलिस्ट' : 'Required Documents Checklist'}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {lang === 'hi'
                      ? 'क्लिक करके चेक करें कि आपके पास कौन से दस्तावेज तैयार हैं।'
                      : 'Interactive checklist: Mark the documents you have ready.'}
                  </p>
                </div>

                {/* Progress counter */}
                <div className="bg-orange-50 border border-orange-200 px-4 py-2 rounded-xl flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-orange-800 uppercase block">Ready</span>
                    <span className="text-sm font-black text-orange-600">
                      {completedDocsCount} / {totalDocsCount}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-xs">
                    {progressPercent}%
                  </div>
                </div>
              </div>
              <div className="h-1 w-16 bg-orange-600 rounded-full" />

              {/* Checklist Items */}
              <div className="space-y-3">
                {article.requiredDocuments.map((doc, idx) => {
                  const isChecked = !!checkedDocs[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleDoc(idx)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 select-none ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-orange-300 text-slate-900'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked
                            ? 'bg-emerald-600 text-white'
                            : 'border-2 border-slate-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </div>

                      <div className="flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-bold ${isChecked ? 'text-emerald-900 line-through' : 'text-slate-900'}`}>
                            {lang === 'hi' ? doc.nameHi : doc.nameEn}
                          </p>
                          {doc.mandatory ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                              Mandatory
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              Optional
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {lang === 'hi' ? doc.requirementHi : doc.requirementEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Ready Notification Banner */}
              {progressPercent === 100 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl bg-emerald-600 text-white flex items-center justify-between gap-4 shadow-md"
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
                    <span>All documents ready! Click below to send them on WhatsApp for instant processing.</span>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-white text-emerald-800 text-xs font-black hover:bg-emerald-50 transition-colors shrink-0"
                  >
                    Send on WhatsApp
                  </a>
                </motion.div>
              )}
            </motion.section>

            {/* 3.4 Expert Citizen Tips */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="bg-amber-50/80 rounded-2xl p-6 sm:p-8 border border-amber-200 shadow-2xs space-y-4"
            >
              <h3 className="text-base sm:text-lg font-black text-amber-950 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span>{lang === 'hi' ? 'विशेष सावधानियां व सुझाव' : 'Expert Citizen Tips & Guidelines'}</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-amber-900">
                {(lang === 'hi' ? article.expertTipsHi : article.expertTipsEn).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* 3.5 Embedded Free PDF & Citizen Tools Widget */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30 mb-2">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Free Browser Tools Hub</span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-black text-white">
                    Need to resize, compress, or merge documents for this service?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Use our 100% free online PDF and image tools right now in your browser without uploading to external servers.
                  </p>
                </div>

                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all shrink-0 shadow-md"
                >
                  <span>Launch Free PDF &amp; AI Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* 3 Recommended Tools Mini Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { id: 'compress-pdf', name: 'Compress PDF (KB)', desc: 'Reduce PDF to under 100KB/200KB', path: '/tools' },
                  { id: 'scan-to-pdf', name: 'Scan to B&W PDF', desc: 'High-contrast clean photocopy scan', path: '/tools' },
                  { id: 'merge-pdf', name: 'Merge Documents', desc: 'Combine Aadhaar, Marksheet & Photo', path: '/tools' },
                ].map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-orange-500 hover:bg-slate-800 transition-all block group"
                  >
                    <h5 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                      {tool.name}
                    </h5>
                    <p className="text-xs text-slate-400 mt-1">{tool.desc}</p>
                    <div className="text-[11px] font-semibold text-orange-400 mt-3 flex items-center gap-1">
                      <span>Use Free Tool</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.section>

            {/* 3.6 Frequently Asked Questions (Accordion) */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-6 h-6 text-orange-600" />
                  <span>{lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}</span>
                </h2>
                <div className="h-1 w-16 bg-orange-600 rounded-full mt-2" />
              </div>

              <div className="space-y-3">
                {article.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-bold text-sm sm:text-base text-slate-900 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors"
                      >
                        <span>{lang === 'hi' ? faq.questionHi : faq.questionEn}</span>
                        <ChevronRight
                          className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-90 text-orange-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="p-4 bg-white text-xs sm:text-sm text-slate-700 border-t border-slate-100 leading-relaxed space-y-2"
                          >
                            <p>{lang === 'hi' ? faq.answerHi : faq.answerEn}</p>
                            <p className="text-slate-500 text-xs italic pt-1">
                              {lang === 'hi' ? faq.answerEn : faq.answerHi}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </main>

          {/* RIGHT: Sticky Action Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-32 space-y-6">
              
              {/* Primary Instant Apply Card */}
              <div className="bg-gradient-to-b from-orange-600 to-amber-600 text-white rounded-2xl p-6 shadow-xl shadow-orange-600/20 space-y-5 relative overflow-hidden">
                {/* Decorative circle */}
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white inline-block">
                    Doorstep / Store Service
                  </span>
                  <h3 className="text-xl font-black text-white">
                    Apply for this Service
                  </h3>
                  <p className="text-xs text-orange-100">
                    Send documents on WhatsApp or visit our center for same-day processing.
                  </p>
                </div>

                {/* Turnaround & Fee Summary in Sidebar */}
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3.5 space-y-2 text-xs border border-white/15">
                  <div className="flex items-center justify-between">
                    <span className="text-orange-100">Turnaround:</span>
                    <span className="font-bold text-white">
                      {lang === 'hi' ? article.estimatedTimeHi : article.estimatedTimeEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-100">Estimated Fee:</span>
                    <span className="font-bold text-white">
                      {lang === 'hi' ? article.feeStructureHi : article.feeStructureEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-100">Delivery Mode:</span>
                    <span className="font-bold text-white">Digital &amp; Physical Print</span>
                  </div>
                </div>

                {/* Primary CTA Buttons */}
                <div className="space-y-2.5 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-orange-700 hover:bg-orange-50 font-black text-sm shadow-md transition-all active:scale-98"
                  >
                    <MessageCircle className="w-4 h-4 fill-orange-600 text-orange-600" />
                    <span>Apply via WhatsApp (9412901832)</span>
                  </a>

                  <a
                    href="tel:+919412901832"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-orange-700/60 hover:bg-orange-700 text-white font-bold text-xs border border-white/20 transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Helpline: 9412901832</span>
                  </a>
                </div>

                {/* Guarantee Tag */}
                <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-orange-100 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>100% Privacy &amp; Data Security Assured</span>
                </div>
              </div>

              {/* Store Location & Hours Card */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-4">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-600" />
                  <span>Physical Store Location</span>
                </h4>

                <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                  <p className="font-bold text-slate-900">Dream Pixel Technology</p>
                  <p>Sitarganj Road, Near Big Temple, Khatima, Udham Singh Nagar, Uttarakhand - 262308</p>
                  <p className="text-emerald-700 font-semibold pt-1">
                    Open: Mon - Sun (8:00 AM - 9:00 PM)
                  </p>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="flex-1 py-2 px-3 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>Share Guide</span>
                      </>
                    )}
                  </button>

                  <a
                    href="https://maps.google.com/?q=Khatima+Uttarakhand+Dream+Pixel+Technology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>

      {/* 4. Related Services Bottom Section */}
      {relatedServices.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 block mb-1">
                Explore More
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                Related Cyber Cafe &amp; Digital Services
              </h3>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700"
            >
              <span>View All 35+ Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-orange-500/80 hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ServiceIcon name={service.iconName} className="w-6 h-6" />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                      {lang === 'hi' ? service.titleHi : service.titleEn}
                    </h4>
                    <p className="text-xs text-orange-600 font-medium mt-0.5">
                      {lang === 'hi' ? service.titleEn : service.titleHi}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {lang === 'hi' ? service.descriptionHi : service.descriptionEn}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-orange-600">
                  <span>Read Complete Guide</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
