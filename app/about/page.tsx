'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useLanguage } from '@/lib/language-context';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Award, 
  Users, 
  Sparkles, 
  Laptop, 
  Printer, 
  Cpu, 
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Building2
} from 'lucide-react';

export default function AboutPage() {
  const { lang } = useLanguage();

  const values = [
    {
      titleEn: '100% Trust & Honesty',
      titleHi: '100% ईमानदारी व विश्वसनीयता',
      descEn: 'We treat every customer’s document and financial detail with utmost confidentiality and care.',
      descHi: 'प्रत्येक ग्राहक के प्रमाण पत्रों और जानकारी को पूर्ण रूप से सुरक्षित और गोपनीय रखा जाता है।',
      icon: ShieldCheck,
    },
    {
      titleEn: 'Zero-Error Precision',
      titleHi: 'सटीक एवं त्रुटिहीन कार्य',
      descEn: 'Every online form, certificate application, or website project is thoroughly verified before final submission.',
      descHi: 'फॉर्म भरने से पहले पूरी जांच ताकि किसी भी प्रकार की गलती या रिजेक्शन का खतरा न रहे।',
      icon: Award,
    },
    {
      titleEn: 'Customer Comfort & Doorstep Ease',
      titleHi: 'ग्राहक सुविधा - घर बैठे सेवा',
      descEn: 'Bridging the digital divide in Khatima by enabling everyone to access digital tools from the comfort of their home.',
      descHi: 'खटीमा के सभी नागरिकों और व्यापारियों को घर बैठे आधुनिक डिजिटल सेवाओं का लाभ पहुंचाना।',
      icon: Users,
    },
    {
      titleEn: 'Modern Tech & Creativity',
      titleHi: 'आधुनिक तकनीक व रचनात्मकता',
      descEn: 'From high-speed computing to elegant web development and viral social media marketing for local brands.',
      descHi: 'हाई-स्पीड इंटरनेट, लेजर प्रिंटिंग, वेबसाइट डेवलपमेंट और सोशल मीडिया मार्केटिंग का आधुनिक कॉम्बो।',
      icon: Cpu,
    },
  ];

  const infrastructure = [
    { titleEn: 'High Speed Optical Fiber Internet', titleHi: 'हाई-स्पीड ऑप्टिकल फाइबर इंटरनेट', icon: Cpu },
    { titleEn: 'High Resolution Color & Laser Printers', titleHi: 'हाई-डेफिनिशन कलर व लेजर प्रिंटर्स', icon: Printer },
    { titleEn: 'Licensed Graphic & Web Dev Tools', titleHi: 'लाइसेंस्ड ग्राफिक व वेब डेवलपमेंट टूल्स', icon: Laptop },
    { titleEn: 'Comfortable Waiting & Consultation Lounge', titleHi: 'आरामदायक सिटिंग व कंसल्टेशन स्पेस', icon: Building2 },
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-slate-100/70 border-b border-slate-200/80 pt-10 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-2">
            {lang === 'hi' ? 'हमारे बारे में' : 'About Dream Pixel'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'hi'
              ? 'ड्रीम पिक्सल टेक्नोलॉजी - खटीमा का आधुनिक डिजिटल केंद्र'
              : 'Dream Pixel Technology - Khatima\'s Modern Digital Tech Hub'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            {lang === 'hi'
              ? 'मेलाघाट रोड, कञ्जाबाग, खटीमा (उत्तराखंड) में स्थित आपका विश्वसनीय और आधुनिक साइबर कैफे व डिजिटल सॉल्यूशन सेंटर।'
              : 'Located at Melaghat Road, Kanjabag, Khatima (Uttarakhand) – your reliable, state-of-the-art cyber cafe and digital agency.'}
          </p>
        </div>
      </section>

      {/* Main Story & Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'hi' ? 'हमारा उद्देश्य' : 'Our Mission & Story'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {lang === 'hi'
                ? 'सरकारी योजनाओं से लेकर आधुनिक डिजिटल मार्केटिंग तक एक ही छत के नीचे!'
                : 'Empowering Citizens & Businesses with Fast, Seamless Digital Services.'}
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'hi'
                ? 'ड्रीम पिक्सल टेक्नोलॉजी की शुरुआत खटीमा और आसपास के ग्रामीण व शहरी नागरिकों को बिना किसी परेशानी के सरकारी योजनाओं और डिजिटल सेवाओं का लाभ देने के उद्देश्य से की गई। जहां आम तौर पर लोगों को साइबर कैफे पर लंबी लाइनों में खड़ा होना पड़ता था, हमने "घर बैठे काम" की क्रांतिकारी सुविधा शुरू की।'
                : 'Dream Pixel Technology was founded in Khatima to bring stress-free, fast, and transparent access to government e-governance schemes and modern digital services. We eliminated tedious waiting times by enabling citizens to send documents via WhatsApp and get instant delivery.'}
            </p>

            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'hi'
                ? 'इसके साथ ही, हम स्थानीय व्यापारियों, दुकानों, कोचिंग सेंटर्स और युवाओं के लिए वेबसाइट डेवलपमेंट, सोशल मीडिया हैंडलिंग, गूगल मैप लिस्टिंग, वीडियो एडिटिंग और डिजिटल एड्स की संपूर्ण सेवा प्रदान करते हैं ताकि उनका बिजनेस तेजी से ग्रो कर सके।'
                : 'In addition to standard cyber cafe functions, we empower local business owners with custom website development, Google Map listings, social media management, promotional video editing, and automated WhatsApp setups.'}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              <div className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-200 text-center">
                <span className="text-xl sm:text-2xl font-black text-orange-600 block">5,000+</span>
                <span className="text-[11px] font-semibold text-slate-700">
                  {lang === 'hi' ? 'संतुष्ट ग्राहक' : 'Happy Customers'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-center">
                <span className="text-xl sm:text-2xl font-black text-blue-600 block">25+</span>
                <span className="text-[11px] font-semibold text-slate-700">
                  {lang === 'hi' ? 'डिजिटल सेवाएं' : 'Services Offered'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-center">
                <span className="text-xl sm:text-2xl font-black text-emerald-600 block">100%</span>
                <span className="text-[11px] font-semibold text-slate-700">
                  {lang === 'hi' ? 'सटीकता व सुरक्षा' : 'Data Security'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Brand Badge Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-7 text-white border border-slate-700 space-y-5">
            <div className="bg-white p-3 rounded-xl inline-block shadow-sm">
              <Logo size="md" />
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block">{lang === 'hi' ? 'मुख्य केंद्र:' : 'Main Location:'}</strong>
                  <span>Melaghat Road, Kanjabag, Khatima, Uttarakhand (262308)</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block">{lang === 'hi' ? 'हेल्पलाइन नंबर:' : 'Helpline / WhatsApp:'}</strong>
                  <a href="tel:9412901832" className="text-orange-400 font-bold hover:underline">
                    +91 9412901832
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block">{lang === 'hi' ? 'कार्य समय:' : 'Working Hours:'}</strong>
                  <span>Mon - Sun: 8:00 AM to 9:00 PM</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700 flex flex-col gap-2">
              <a
                href="https://wa.me/919412901832"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{lang === 'hi' ? 'व्हाट्सएप पर बात करें' : 'Chat on WhatsApp'}</span>
              </a>
              <Link
                href="/order"
                className="w-full py-2.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'hi' ? 'ऑनलाइन आर्डर व पेमेंट' : 'Order & Pay Online'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-orange-600 font-bold text-xs uppercase tracking-wider">
            {lang === 'hi' ? 'हमारे सिद्धांत' : 'Our Values'}
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-1">
            {lang === 'hi' ? 'जिन सिद्धांतों पर हम काम करते हैं' : 'Principles That Guide Dream Pixel'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/80 flex items-center justify-center text-orange-600 mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {lang === 'hi' ? v.titleHi : v.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'hi' ? v.descHi : v.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Infrastructure & Tech Equipment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-10 border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-black text-white">
              {lang === 'hi' ? 'हमारा डिजिटल इंफ्रास्ट्रक्चर' : 'Our High-Tech Setup in Khatima'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {lang === 'hi'
                ? 'आधुनिकतम टूल्स व मशीनों द्वारा काम बिना रुके और सर्वोत्तम क्वालिटी के साथ होता है।'
                : 'Equipped with commercial grade machinery and fast connections for zero interruption.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {infrastructure.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-200">
                    {lang === 'hi' ? item.titleHi : item.titleEn}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
