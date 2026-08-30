'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { FAQS } from '@/lib/data';
import { 
  ShieldCheck, 
  Clock, 
  Home, 
  CreditCard, 
  CodeXml, 
  Headphones, 
  CheckCircle, 
  XCircle, 
  Sparkles, 
  ChevronDown, 
  ArrowRight,
  Phone,
  MessageCircle,
  FileCheck2,
  Lock
} from 'lucide-react';

export default function FeaturesPage() {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const coreFeatures = [
    {
      icon: Home,
      titleEn: '100% Home Service Guarantee',
      titleHi: 'घर बैठे 100% काम की सुविधा',
      descEn: 'No need to waste hours traveling or standing in crowded lines. Just send document photos on WhatsApp and receive everything on your phone.',
      descHi: 'दुकान पर आए बिना या घंटों लाइन में लगे बिना सारा काम घर बैठे कराएं। बस व्हाट्सएप पर फोटो भेजें और तैयार काम अपने फोन पर पाएं।',
      color: 'bg-orange-50 text-orange-600 border-orange-200',
    },
    {
      icon: Clock,
      titleEn: 'Lightning Fast Turnaround',
      titleHi: 'सुपर फास्ट एवं समय पर डिलीवरी',
      descEn: 'We value your urgent deadlines. Same-day processing for admit cards, job forms, life certificates, and fast-track certificates.',
      descHi: 'हम आपके समय की कद्र करते हैं। एडमिट कार्ड, परीक्षा फॉर्म, डिजिटल जीवन प्रमाण पत्र और तत्काल फॉर्म्स तुरंत तैयार किए जाते हैं।',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
    {
      icon: CreditCard,
      titleEn: 'Flexible Online UPI Payments',
      titleHi: 'आसान ऑनलाइन व UPI भुगतान',
      descEn: 'Zero cash hassles. Pay safely through Google Pay, PhonePe, Paytm, BHIM UPI (7830842056@okbizaxis), or dynamic QR code scan.',
      descHi: 'खुले पैसों की कोई समस्या नहीं। Google Pay, PhonePe, Paytm, BHIM UPI या QR कोड स्कैन करके सीधे ऑनलाइन भुगतान करें।',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      icon: Lock,
      titleEn: '100% Data Confidentiality & Security',
      titleHi: 'पूर्ण डाटा गोपनीयता व सुरक्षा',
      descEn: 'Your sensitive personal documents (Aadhaar, PAN, bank passbooks) are processed with strict privacy and never shared or misused.',
      descHi: 'आपके आधार कार्ड, बैंक पासबुक एवं निजी दस्तावेजों की गोपनीयता हमारी सर्वोच्च प्राथमिकता है। 100% सुरक्षित प्रबंधन।',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
    {
      icon: CodeXml,
      titleEn: 'Complete Full-Stack Digital Agency',
      titleHi: 'साइबर कैफे + डिजिटल टेक एजेंसी',
      descEn: 'Not just standard form-filling! We build professional websites, run Facebook & Google Ads, create viral reels, and manage business branding.',
      descHi: 'सिर्फ कैफे नहीं, बल्कि आधुनिक वेबसाइट निर्माण, सोशल मीडिया मार्केटिंग, वीडियो एडिटिंग और बिजनेस ब्रांडिंग का सम्पूर्ण केंद्र।',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      icon: Headphones,
      titleEn: 'Dedicated Support 7 Days a Week',
      titleHi: 'सप्ताह के सातों दिन एक्टिव सपोर्ट',
      descEn: 'Direct assistance from morning 8:00 AM to night 9:00 PM over phone call or WhatsApp for all inquiries and updates.',
      descHi: 'सुबह 8:00 से रात 9:00 बजे तक कॉल व व्हाट्सएप पर लगातार मार्गदर्शन व सहायता उपलब्ध।',
      color: 'bg-rose-50 text-rose-600 border-rose-200',
    },
  ];

  const comparison = [
    {
      featureEn: 'Home Service & WhatsApp Delivery',
      featureHi: 'घर बैठे व्हाट्सएप पर काम व डिलीवरी',
      dp: true,
      others: false,
    },
    {
      featureEn: 'Instant UPI & QR Code Online Payments',
      featureHi: 'ऑनलाइन UPI व QR कोड पेमेंट स्वीकृति',
      dp: true,
      others: false,
    },
    {
      featureEn: 'Modern Web Development & Digital Ads',
      featureHi: 'वेबसाइट डिजाइनिंग व सोशल मीडिया मार्केटिंग',
      dp: true,
      others: false,
    },
    {
      featureEn: 'Dedicated Document Verification (Zero Errors)',
      featureHi: 'फॉर्म भरने से पहले 100% डाटा सत्यापन',
      dp: true,
      others: false,
    },
    {
      featureEn: 'Video Editing & Content Creation Support',
      featureHi: 'वीडियो एडिटिंग, रील्स व बैनर डिजाइनिंग',
      dp: true,
      others: false,
    },
    {
      featureEn: '7 Days Open (8 AM - 9 PM Helpline)',
      featureHi: 'सातों दिन सुबह 8 से रात 9 बजे तक खुली सेवा',
      dp: true,
      others: false,
    },
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-slate-100/70 border-b border-slate-200/80 pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-2">
            {lang === 'hi' ? 'हमारी खासियत' : 'Why Choose Dream Pixel'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'hi'
              ? 'क्यों ड्रीम पिक्सल टेक्नोलॉजी खटीमा का सबसे पसंदीदा सेंटर है?'
              : 'What Makes Dream Pixel Technology Khatima\'s Best Choice?'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            {lang === 'hi'
              ? 'विश्वसनीयता, आधुनिक तकनीक, घर बैठे सुविधा और ऑनलाइन पेमेंट्स के साथ आपकी हर जरूरत का समाधान।'
              : 'Unmatched reliability, cutting-edge digital capabilities, doorstep ease, and transparent online transactions.'}
          </p>
        </div>
      </section>

      {/* 6 Core Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-4 ${feat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {lang === 'hi' ? feat.titleHi : feat.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === 'hi' ? feat.descHi : feat.descEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-orange-600">
                  <span>{lang === 'hi' ? '100% सत्यापित सुविधा' : 'Verified Standard'}</span>
                  <CheckCircle className="w-3.5 h-3.5 ml-1 text-emerald-600" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-black text-slate-900">
              {lang === 'hi' ? 'ड्रीम पिक्सल टेक्नोलॉजी बनाम अन्य साधारण कैफे' : 'Dream Pixel Technology vs. Regular Cyber Cafes'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {lang === 'hi' ? 'देखें हमें क्या बनाता है सबसे अलग और खास' : 'See the difference in technology and customer comfort'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 px-4 font-bold text-slate-900">{lang === 'hi' ? 'सुविधा / विशेषता' : 'Feature'}</th>
                  <th className="py-3 px-4 font-bold text-orange-600 bg-orange-50/70 rounded-t-xl text-center">
                    Dream Pixel Technology
                  </th>
                  <th className="py-3 px-4 font-semibold text-slate-500 text-center">
                    {lang === 'hi' ? 'अन्य साधारण कैफे' : 'Other Cafes'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {lang === 'hi' ? row.featureHi : row.featureEn}
                    </td>
                    <td className="py-3.5 px-4 bg-orange-50/40 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="hidden sm:inline">{lang === 'hi' ? 'हां उपलब्ध' : 'Available'}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                        <XCircle className="w-4 h-4 text-slate-300" />
                        <span className="hidden sm:inline">{lang === 'hi' ? 'सीमित/नहीं' : 'Limited'}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center mb-8">
          <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-1">
            {lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-orange-600 transition-colors"
                >
                  <span className="text-sm sm:text-base">
                    {lang === 'hi' ? faq.qHi : faq.qEn}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {lang === 'hi' ? faq.aHi : faq.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">
              {lang === 'hi' ? 'अभी घर बैठे सेवा शुरू कराएं!' : 'Ready to Experience Fast Home Service?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {lang === 'hi' ? 'व्हाट्सएप 9412901832 पर संपर्क करें या ऑनलाइन आर्डर करें।' : 'Contact on WhatsApp 9412901832 or place an online order directly.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/order"
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-md transition-all"
            >
              {lang === 'hi' ? 'ऑनलाइन आर्डर व पेमेंट' : 'Order & Pay Online'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
