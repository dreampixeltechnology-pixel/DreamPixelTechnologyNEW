'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { ToolMetadata, getRelatedTools } from '@/lib/tools-data';
import ToolWorkbench from '@/components/ToolWorkbench';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  Printer,
  Sparkles,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  Lock,
  Smartphone,
  Layers,
  FileText,
  Home,
  MessageCircle,
  FileStack,
  Minimize2,
  Camera,
  FileBadge,
  Sliders,
  Scissors,
  RefreshCw,
  QrCode,
  Combine,
  Check,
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

interface ToolDetailClientProps {
  tool: ToolMetadata;
}

export default function ToolDetailClient({ tool }: ToolDetailClientProps) {
  const { lang, toggleLang } = useLanguage();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const relatedTools = getRelatedTools(tool.id, 3);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      {/* 1. Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap">
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'होम' : 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href="/tools"
              className="hover:text-orange-600 transition-colors"
            >
              {lang === 'hi' ? 'ऑनलाइन टूल्स' : 'Free Tools'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-orange-600 font-bold">
              {lang === 'hi' ? tool.nameHi : tool.nameEn}
            </span>
          </nav>
        </div>
      </div>

      {/* 2. Top Header Banner - Displaying Tool's Name at the Top & Tagline */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto space-y-5 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'hi' ? tool.categoryLabelHi : tool.categoryLabelEn}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              {tool.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
              100% Free &amp; Private
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-lg shrink-0">
                  <ToolIcon iconName={tool.iconName} className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                    {lang === 'hi' ? tool.nameHi : tool.nameEn}
                  </h1>
                  <p className="text-sm sm:text-base text-orange-200/90 font-medium mt-0.5">
                    {lang === 'hi' ? tool.nameEn : tool.nameHi}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {lang === 'hi' ? tool.taglineHi : tool.taglineEn}
              </p>
            </div>

            {/* Quick Guarantees Badge */}
            <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/80 rounded-2xl p-4 shrink-0 flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Zero Server Upload (Local Browser)</span>
              </div>
              <div className="flex items-center gap-2 text-orange-300 font-semibold">
                <Zap className="w-4 h-4 shrink-0" />
                <span>Instant Processing with No Queue</span>
              </div>
              <div className="flex items-center gap-2 text-blue-300 font-semibold">
                <Printer className="w-4 h-4 shrink-0" />
                <span>High Resolution &amp; No Watermark</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Workspace & Details Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        
        {/* Interactive Tool Card (The Core Workbench) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-12"
        >
          {/* Tool Card Header */}
          <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {lang === 'hi' ? 'लाइव टूल वर्कस्पेस' : 'Interactive Tool Workspace'}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'hi' ? '100% प्राइवेट मोड' : 'Client-Side Safe Execution'}</span>
            </div>
          </div>

          {/* Workbench Body */}
          <div className="p-6 sm:p-8 lg:p-10">
            <ToolWorkbench toolId={tool.id} />
          </div>
        </motion.div>

        {/* 4. Comprehensive Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Left 2 Cols: Description, Steps, and Features */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* About this tool */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-600" />
                <span>
                  {lang === 'hi'
                    ? `इस टूल के बारे में विस्तृत जानकारी`
                    : `About ${tool.nameEn}`}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'hi' ? tool.longDescriptionHi : tool.longDescriptionEn}
              </p>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">
                  {lang === 'hi' ? 'सपोर्टेड फॉर्मेट:' : 'Supported Formats:'}{' '}
                  <span className="text-orange-600 font-mono font-bold">
                    {lang === 'hi' ? tool.supportedFormatsHi : tool.supportedFormatsEn}
                  </span>
                </span>
              </div>
            </div>

            {/* Step-by-Step "How to use" */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>
                  {lang === 'hi'
                    ? 'उपयोग करने का आसान तरीका (How to Use)'
                    : `How to Use ${tool.nameEn} Step by Step`}
                </span>
              </h3>

              <div className="space-y-4">
                {tool.steps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-orange-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {step.stepNumber}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">
                        {lang === 'hi' ? step.titleHi : step.titleEn}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {lang === 'hi' ? step.descriptionHi : step.descriptionEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features Grid */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-xl font-black text-slate-900">
                {lang === 'hi' ? 'मुख्य विशेषताएं (Key Features)' : 'Key Features & Capabilities'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(lang === 'hi' ? tool.keyFeaturesHi : tool.keyFeaturesEn).map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-50/60 border border-orange-100 text-xs font-semibold text-slate-800"
                  >
                    <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-orange-600" />
                <span>
                  {lang === 'hi'
                    ? 'अक्सर पूछे जाने वाले सवाल (FAQs)'
                    : 'Frequently Asked Questions'}
                </span>
              </h3>

              <div className="space-y-3">
                {tool.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-bold text-sm text-slate-900 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span>{lang === 'hi' ? faq.questionHi : faq.questionEn}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180 text-orange-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3"
                          >
                            {lang === 'hi' ? faq.answerHi : faq.answerEn}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right 1 Col: Privacy Guarantee, Related Tools, and WhatsApp Assistance */}
          <div className="space-y-6">
            
            {/* Privacy Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {lang === 'hi' ? '100% प्राइवेसी गारंटी' : '100% Privacy Guarantee'}
                  </h4>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    Zero Server Storage
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'hi' ? tool.privacyGuaranteeHi : tool.privacyGuaranteeEn}
              </p>
            </div>

            {/* Related Tools Sidebar */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h4 className="text-base font-black text-slate-900">
                {lang === 'hi' ? 'अन्य उपयोगी टूल्स' : 'Related Citizen Tools'}
              </h4>

              <div className="space-y-3">
                {relatedTools.map((rel) => {
                  return (
                    <Link
                      key={rel.id}
                      href={`/tools/${rel.id}`}
                      className="p-3.5 rounded-2xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/40 transition-all flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <ToolIcon iconName={rel.iconName} className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold text-slate-900 block truncate group-hover:text-orange-600">
                          {lang === 'hi' ? rel.nameHi : rel.nameEn}
                        </span>
                        <span className="text-[11px] text-slate-500 block truncate">
                          {rel.badge}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/tools"
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'hi' ? 'सभी 10 टूल्स देखें' : 'View All Tools Hub'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Need Print / Doorstep Assistance */}
            <div className="bg-gradient-to-br from-orange-600 to-amber-600 text-white rounded-3xl p-6 shadow-md space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-black/20 px-2.5 py-1 rounded-full inline-block">
                Khatima Cyber Cafe Help
              </span>

              <h4 className="text-lg font-black leading-tight">
                {lang === 'hi'
                  ? 'तैयार फाइल का कलर प्रिंट या लेमिनेशन चाहिए?'
                  : 'Need Color Print, PVC Card or Form Filing?'}
              </h4>

              <p className="text-xs text-orange-100 leading-relaxed">
                {lang === 'hi'
                  ? 'अपनी तैयार पीडीएफ/फोटो हमारे व्हाट्सएप 9412901832 पर भेजें और घर बैठे प्रिंट प्राप्त करें।'
                  : 'Send your generated file on WhatsApp 9412901832 for high quality color prints, PVC cards & home delivery.'}
              </p>

              <div className="space-y-2 pt-1">
                <a
                  href={`https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology,%20I%20used%20the%20${encodeURIComponent(tool.nameEn)}%20tool%20and%20need%20assistance`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp 9412901832</span>
                </a>

                <Link
                  href="/order"
                  className="w-full py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'hi' ? 'ऑनलाइन ऑर्डर व पेमेंट' : 'Order & Pay Online'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
