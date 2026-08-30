'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/lib/language-context';
import { 
  Calculator, 
  X, 
  Plus, 
  Minus, 
  Printer, 
  FileText, 
  CreditCard, 
  Send, 
  Check, 
  Sparkles, 
  ShieldCheck,
  Zap
} from 'lucide-react';

interface PrintItem {
  id: string;
  nameEn: string;
  nameHi: string;
  rate: number;
  unitEn: string;
  unitHi: string;
  category: 'print' | 'pvc' | 'service';
  icon: string;
}

const PRICE_LIST: PrintItem[] = [
  { id: 'bw-print', nameEn: 'B&W Photocopy / Print', nameHi: 'ब्लैक एंड व्हाइट फोटोकॉपी / प्रिंट', rate: 2, unitEn: 'per page', unitHi: 'प्रति पेज', category: 'print', icon: 'Printer' },
  { id: 'color-print', nameEn: 'Color Document Print', nameHi: 'कलर डॉक्यूमेंट प्रिंट', rate: 10, unitEn: 'per page', unitHi: 'प्रति पेज', category: 'print', icon: 'Printer' },
  { id: 'photo-paper', nameEn: 'Glossy Passport Photo (8 Pcs)', nameHi: 'ग्लॉसी पासपोर्ट फोटो (8 पीस शीट)', rate: 40, unitEn: 'per sheet', unitHi: 'प्रति शीट', category: 'print', icon: 'Printer' },
  { id: 'lamination-a4', nameEn: 'A4 Military Grade Lamination', nameHi: 'A4 वाटरप्रूफ लैमिनेशन', rate: 20, unitEn: 'per doc', unitHi: 'प्रति दस्तावेज', category: 'print', icon: 'FileText' },
  { id: 'pvc-card', nameEn: 'HD Smart PVC Card (Aadhaar/PAN/Voter/Ayushman)', nameHi: 'एचडी स्मार्ट पीवीसी कार्ड', rate: 50, unitEn: 'per card', unitHi: 'प्रति कार्ड', category: 'pvc', icon: 'CreditCard' },
  { id: 'form-filling', nameEn: 'Govt Job / Exam Online Form Filling', nameHi: 'सरकारी नौकरी / परीक्षा ऑनलाइन फॉर्म', rate: 60, unitEn: 'per application', unitHi: 'प्रति फॉर्म', category: 'service', icon: 'Zap' },
  { id: 'cert-apply', nameEn: 'Income / Domicile / Caste eDistrict Apply', nameHi: 'आय / मूल निवास / जाति प्रमाण पत्र आवेदन', rate: 70, unitEn: 'per certificate', unitHi: 'प्रति प्रमाण पत्र', category: 'service', icon: 'FileText' },
  { id: 'urgent-doorstep', nameEn: 'Express Doorstep Delivery (Khatima Town)', nameHi: 'एक्सप्रेस होम डिलीवरी (खटीमा क्षेत्र)', rate: 30, unitEn: 'per order', unitHi: 'प्रति आर्डर', category: 'service', icon: 'Zap' },
];

export default function RateCalculatorModal({ isOpen, onClose }: { isOpen: boolean; onClose: boolean | (() => void) }) {
  const { lang } = useLanguage();
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'bw-print': 0,
    'color-print': 0,
    'photo-paper': 0,
    'lamination-a4': 0,
    'pvc-card': 1,
    'form-filling': 0,
    'cert-apply': 0,
    'urgent-doorstep': 0,
  });

  const [copied, setCopied] = useState(false);

  const handleQtyChange = (id: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const calculateTotal = () => {
    return PRICE_LIST.reduce((sum, item) => {
      const qty = quantities[item.id] || 0;
      return sum + qty * item.rate;
    }, 0);
  };

  const selectedItems = PRICE_LIST.filter(item => (quantities[item.id] || 0) > 0);
  const totalAmount = calculateTotal();

  const generateWhatsAppMessage = () => {
    let msg = `*Dream Pixel Technology - Rate Calculation & Order*\n\n`;
    selectedItems.forEach(item => {
      const qty = quantities[item.id];
      const cost = qty * item.rate;
      msg += `• ${item.nameEn} x ${qty} = ₹${cost}\n`;
    });
    msg += `\n*Estimated Total: ₹${totalAmount}*\n\n_I want to place this order with online payment. Please assist!_`;
    return encodeURIComponent(msg);
  };

  const handleWhatsAppSend = () => {
    const msg = generateWhatsAppMessage();
    window.open(`https://wa.me/919412901832?text=${msg}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-start justify-between relative shrink-0">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold">
              <Calculator className="w-3.5 h-3.5 text-orange-400" />
              <span>Instant Rate Estimator (रेट कैलकुलेटर)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {lang === 'hi' ? 'साइबर कैफे व प्रिंटिंग रेट कैलकुलेटर' : 'Cyber Cafe & Service Cost Calculator'}
            </h2>
            <p className="text-xs text-slate-300">
              {lang === 'hi'
                ? 'अपनी जरूरत के अनुसार मात्रा चुनें और तुरंत पारदर्शी बिल व व्हाट्सएप कोटेशन पाएं।'
                : 'Select your required quantity to get transparent, zero-hidden-fee pricing.'}
            </p>
          </div>

          <button
            onClick={() => typeof onClose === 'function' && onClose()}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Items List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 divide-y divide-slate-100 space-y-3">
          {PRICE_LIST.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <div
                key={item.id}
                className={`pt-3 first:pt-0 flex items-center justify-between gap-3 p-3 rounded-2xl transition-colors ${
                  qty > 0 ? 'bg-orange-50/60 border border-orange-200/80' : 'hover:bg-slate-50'
                }`}
              >
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-slate-900 block">
                    {lang === 'hi' ? item.nameHi : item.nameEn}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="text-orange-600 font-bold">₹{item.rate}</span>
                    <span>/ {lang === 'hi' ? item.unitHi : item.unitEn}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl shadow-2xs overflow-hidden">
                    <button
                      onClick={() => handleQtyChange(item.id, -1)}
                      disabled={qty <= 0}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-bold text-slate-900 select-none">
                      {qty}
                    </span>
                    <button
                      onClick={() => handleQtyChange(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 text-orange-600" />
                    </button>
                  </div>

                  <div className="w-16 text-right font-black text-sm text-slate-900">
                    ₹{qty * item.rate}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer - Total & WhatsApp CTA */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-semibold block uppercase tracking-wider">
              {lang === 'hi' ? 'कुल अनुमानित शुल्क' : 'Total Estimated Cost'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-slate-900">
                ₹{totalAmount}
              </span>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                100% Transparent
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleWhatsAppSend}
              disabled={totalAmount === 0}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'hi' ? 'व्हाट्सएप पर आर्डर भेजें' : 'Send Order via WhatsApp'}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
