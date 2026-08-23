'use client';

import React from 'react';
import Link from 'next/link';
import { ServiceItem } from '@/lib/data';
import { useLanguage } from '@/lib/language-context';
import ServiceIcon from '@/components/ServiceIcon';
import { 
  X, 
  Clock, 
  IndianRupee, 
  FileCheck2, 
  MessageCircle, 
  CreditCard, 
  CheckCircle, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export default function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  if (!service) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello Dream Pixel Technology! I want to apply for *${service.titleEn}* (${service.titleHi}). Please tell me the next steps.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5 mb-1">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
              <ServiceIcon name={service.iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-600/30 text-orange-300 border border-orange-500/30 uppercase tracking-wider mb-1">
                {service.category === 'govt' ? 'Citizen & Govt Service' :
                 service.category === 'digital' ? 'Digital & Web Solution' :
                 service.category === 'printing' ? 'Printing & Documentation' : 'Business Registration'}
              </span>
              <h3 className="text-xl font-bold text-white leading-snug">{service.titleEn}</h3>
              <p className="text-sm font-semibold text-orange-400">{service.titleHi}</p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Service Overview
            </h4>
            <p className="text-slate-800 text-sm leading-relaxed mb-1">{service.descriptionEn}</p>
            <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
              &quot;{service.descriptionHi}&quot;
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                <Clock className="w-3.5 h-3.5 text-orange-600" />
                <span>Processing Time (समय)</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{service.turnaroundEn}</p>
              <p className="text-xs text-slate-500">{service.turnaroundHi}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                <span>Estimated Fee (शुल्क)</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{service.priceEstimate}</p>
              <p className="text-xs text-emerald-700 font-medium">No Hidden Charges</p>
            </div>
          </div>

          {/* Required Documents Checklist (Bilingual) */}
          {service.requiredDocsEn && service.requiredDocsEn.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-orange-600" />
                <span>Required Documents (जरूरी कागजात checklist)</span>
              </h4>
              <ul className="space-y-2 bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5">
                {service.requiredDocsEn.map((docEn, idx) => {
                  const docHi = service.requiredDocsHi && service.requiredDocsHi[idx] ? service.requiredDocsHi[idx] : null;
                  return (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-800 font-medium">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span>{docEn}</span>
                        {docHi && <span className="text-slate-600 ml-1.5 font-normal">({docHi})</span>}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-[11px] text-slate-500 mt-1.5 pl-1">
                * You can simply send clear photos of these documents via WhatsApp to <strong>9412901832</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
          <Link
            href={`/order?service=${service.id}`}
            onClick={onClose}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-sm transition-all"
          >
            <CreditCard className="w-4 h-4" />
            <span>Apply &amp; Pay Online</span>
          </Link>

          <a
            href={`https://wa.me/919412901832?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
