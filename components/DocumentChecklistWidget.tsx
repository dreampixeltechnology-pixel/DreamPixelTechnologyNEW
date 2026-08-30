'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { 
  CheckSquare, 
  Square, 
  FileCheck2, 
  FileBadge, 
  ArrowRight, 
  Sparkles, 
  Check, 
  Copy, 
  HelpCircle,
  Scissors,
  Minimize2,
  FileStack,
  ChevronDown
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  nameEn: string;
  nameHi: string;
  docTypes: { textEn: string; textHi: string; toolLink?: string; toolLabel?: string }[];
  photoSpecEn: string;
  photoSpecHi: string;
  recommendedTool: { name: string; href: string };
  timelineEn: string;
  timelineHi: string;
}

const CHECKLIST_SERVICES: ChecklistItem[] = [
  {
    id: 'pan-card',
    nameEn: 'New PAN Card / Correction',
    nameHi: 'नया पैन कार्ड व सुधार',
    docTypes: [
      { textEn: 'Aadhaar Card (Linked with active Mobile OTP)', textHi: 'आधार कार्ड (ओटीपी के लिए मोबाइल लिंक)', toolLink: '/tools/merge-pdf', toolLabel: 'Merge Aadhaar PDF' },
      { textEn: '2 Passport Size Color Photos (White background)', textHi: '2 पासपोर्ट साइज फोटो (सफेद बैकग्राउंड)', toolLink: '/tools/passport-photo-maker', toolLabel: 'Make 8-Photo Sheet' },
      { textEn: 'Signature on white paper with black/blue ink', textHi: 'सादे सफेद कागज पर साफ हस्ताक्षर', toolLink: '/tools/signature-resizer', toolLabel: 'Resize Signature 20KB' },
      { textEn: 'Old PAN Copy (Only for correction / reprint)', textHi: 'पुराने पैन की कॉपी (केवल सुधार हेतु)' },
    ],
    photoSpecEn: 'Photo under 50KB (3.5 x 2.5 cm) & Sign under 20KB',
    photoSpecHi: 'फोटो 50KB से कम और हस्ताक्षर 20KB से कम',
    recommendedTool: { name: 'Exam Photo Resizer', href: '/tools/exam-photo-resizer' },
    timelineEn: 'Instant ePAN in 2 Hours • Physical PAN in 7 Days',
    timelineHi: '2 घंटे में ePAN • 7 दिन में डाक द्वारा पीवीसी कार्ड',
  },
  {
    id: 'income-cert',
    nameEn: 'Income Certificate (आय प्रमाण पत्र)',
    nameHi: 'आय प्रमाण पत्र (eDistrict Uttarakhand)',
    docTypes: [
      { textEn: 'Aadhaar Card of Applicant & Family Head', textHi: 'आवेदक व मुखिया का आधार कार्ड' },
      { textEn: 'Parivar Register Nakal (Certified copy)', textHi: 'परिवार रजिस्टर की प्रमाणित नकल', toolLink: '/tools/scan-to-pdf', toolLabel: 'Scan Document PDF' },
      { textEn: 'Self-declaration affidavit / Salary Slip', textHi: 'स्वप्रमाणित आय घोषणा पत्र / वेतन पर्ची' },
      { textEn: 'Recent Passport Photograph', textHi: 'हाल ही में खींची गई पासपोर्ट फोटो', toolLink: '/tools/passport-photo-maker', toolLabel: 'Create Photo' },
    ],
    photoSpecEn: 'Single combined PDF under 200KB for portal upload',
    photoSpecHi: 'पोर्टल अपलोड हेतु 200KB से कम का सिंगल पीडीएफ',
    recommendedTool: { name: 'Compress PDF to 200KB', href: '/tools/compress-pdf' },
    timelineEn: '3 - 7 Working Days via Tehsildar',
    timelineHi: 'तहसीलदार द्वारा 3 से 7 कार्य दिवस में',
  },
  {
    id: 'mool-niwas',
    nameEn: 'Domicile / Mool Niwas (मूल निवास)',
    nameHi: 'मूल निवास / स्थाई निवास प्रमाण पत्र',
    docTypes: [
      { textEn: 'Applicant Aadhaar + Parents Aadhaar', textHi: 'आवेदक व माता-पिता का आधार कार्ड' },
      { textEn: 'Class 1st, 5th, 8th or 10th Uttarakhand Marksheet', textHi: 'कक्षा 1, 5, 8 या 10वीं की उत्तराखंड स्कूल मार्कशीट', toolLink: '/tools/merge-pdf', toolLabel: 'Combine Marksheets' },
      { textEn: 'Khatoni / Old Land Registry / Parivar Register', textHi: 'खतौनी / पुरानी रजिस्ट्री / परिवार रजिस्टर' },
      { textEn: 'Notarized Domicile Affidavit', textHi: 'शपथ पत्र (Affidavit)' },
    ],
    photoSpecEn: 'Clear legible PDF documents under 300KB each',
    photoSpecHi: 'साफ सुथरे पीडीएफ डाक्यूमेंट्स (प्रत्येक 300KB के अंदर)',
    recommendedTool: { name: 'Merge Documents to PDF', href: '/tools/merge-pdf' },
    timelineEn: '5 - 10 Working Days',
    timelineHi: '5 - 10 कार्य दिवस',
  },
  {
    id: 'govt-jobs',
    nameEn: 'Govt Job / Exam Form (SSC, Police, UKSSSC)',
    nameHi: 'सरकारी नौकरी व प्रतियोगी परीक्षा ऑनलाइन फॉर्म',
    docTypes: [
      { textEn: 'Passport Photo with current Date stamp (if required)', textHi: 'पासपोर्ट फोटो (तारीख सहित यदि अनिवार्य हो)', toolLink: '/tools/exam-photo-resizer', toolLabel: 'Resize Photo (20-50KB)' },
      { textEn: 'Scanned signature on pure white background', textHi: 'सादे सफेद पेपर पर स्कैन हस्ताक्षर', toolLink: '/tools/signature-resizer', toolLabel: 'Resize Sign (10-20KB)' },
      { textEn: '10th / 12th / Graduation Marksheet PDFs', textHi: '10वीं / 12वीं / ग्रेजुएशन मार्कशीट', toolLink: '/tools/compress-pdf', toolLabel: 'Compress to 100KB' },
      { textEn: 'Caste / EWS / Domicile Certificate PDF', textHi: 'जाति / ईडब्ल्यूएस / मूल निवास प्रमाण पत्र' },
    ],
    photoSpecEn: 'Exact 20KB-50KB JPG photo & 10KB-20KB JPG sign',
    photoSpecHi: 'फोटो 20KB-50KB और हस्ताक्षर 10KB-20KB JPG',
    recommendedTool: { name: 'Signature Resizer', href: '/tools/signature-resizer' },
    timelineEn: 'Same Day Instant Filing + Live Screen Preview',
    timelineHi: 'उसी दिन तुरंत फॉर्म सबमिशन व फाइनल प्रिंटआउट',
  },
];

export default function DocumentChecklistWidget() {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>('pan-card');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const activeService = CHECKLIST_SERVICES.find(s => s.id === selectedId) || CHECKLIST_SERVICES[0];

  const toggleCheck = (idx: number) => {
    const key = `${selectedId}-${idx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyChecklist = () => {
    let text = `📋 *Document Checklist for ${activeService.nameEn}*\n\n`;
    activeService.docTypes.forEach((doc, idx) => {
      const isDone = !!checkedItems[`${selectedId}-${idx}`];
      text += `${isDone ? '✅' : '⬜'} ${doc.textEn} (${doc.textHi})\n`;
    });
    text += `\n📐 *Specs:* ${activeService.photoSpecEn}\n⏱️ *Timeline:* ${activeService.timelineEn}\n\n📍 *Dream Pixel Technology, Khatima* (Call/WhatsApp: 9412901832)`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-2">
            <FileCheck2 className="w-3.5 h-3.5 text-orange-600" />
            <span>Interactive Citizen Readiness Tool</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            {lang === 'hi' ? 'दस्तावेज चेकलिस्ट व आवश्यकता गाइड' : 'Required Document Checklist & Photo Specs'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {lang === 'hi'
              ? 'सेवा चुनें, आवश्यक दस्तावेज टिक करें और सीधे इन-ब्राउज़र टूल्स से फोटो/पीडीएफ रीसाइज़ करें।'
              : 'Select your service, check off documents, and prepare files using free instant browser tools.'}
          </p>
        </div>

        {/* Service Selector Tabs */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {CHECKLIST_SERVICES.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setSelectedId(s.id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedId === s.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'hi' ? s.nameHi : s.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Checklist Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Checkable list */}
        <div className="lg:col-span-8 space-y-3">
          {activeService.docTypes.map((doc, idx) => {
            const isChecked = !!checkedItems[`${selectedId}-${idx}`];
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isChecked
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50/60 hover:bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0 text-slate-500">
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div>
                    <span className={`text-sm font-bold block ${isChecked ? 'line-through opacity-80 text-emerald-900' : 'text-slate-900'}`}>
                      {lang === 'hi' ? doc.textHi : doc.textEn}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      {lang === 'hi' ? doc.textEn : doc.textHi}
                    </span>
                  </div>
                </div>

                {doc.toolLink && (
                  <Link
                    href={doc.toolLink}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-800 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{doc.toolLabel}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            );
          })}

          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">
              Tip: Click on items to mark them as ready.
            </span>
            <button
              onClick={handleCopyChecklist}
              className="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Checklist to WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Specs & Quick Tool Card */}
        <div className="lg:col-span-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-5 space-y-4 shadow-md">
          <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Govt Portal Requirements</span>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 block">Photo &amp; Document Specs</span>
            <p className="text-sm font-bold text-white leading-relaxed">
              {lang === 'hi' ? activeService.photoSpecHi : activeService.photoSpecEn}
            </p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-700">
            <span className="text-xs text-slate-400 block">Official Expected Timeline</span>
            <p className="text-sm font-semibold text-emerald-400">
              {lang === 'hi' ? activeService.timelineHi : activeService.timelineEn}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-700">
            <span className="text-[11px] text-slate-400 block mb-2 font-medium">Recommended In-Browser Tool:</span>
            <Link
              href={activeService.recommendedTool.href}
              className="w-full py-2.5 px-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-between shadow-xs transition-transform active:scale-95"
            >
              <span>{activeService.recommendedTool.name}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
