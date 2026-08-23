'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'hi' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, { en: string; hi: string }> = {
  // Brand & General
  brandName: { en: 'Dream Pixel Technology', hi: 'ड्रीम पिक्सल टेक्नोलॉजी' },
  tagline: { en: 'Cyber Cafe & Digital Tech Solutions', hi: 'साइबर कैफे एवं डिजिटल टेक सॉल्यूशंस' },
  locationShort: { en: 'Khatima (Melaghat Road, Kanjabag)', hi: 'खटीमा (मेलाघाट रोड, कञ्जाबाग)' },
  phone: { en: '9412901832', hi: '9412901832' },
  email: { en: 'dreampixeltechnology@gmail.com', hi: 'dreampixeltechnology@gmail.com' },
  address: { en: 'Melaghat Road, Kanjabag, Khatima, Uttarakhand', hi: 'मेलाघाट रोड, कञ्जाबाग, खटीमा, उत्तराखंड' },
  
  // Navigation
  navHome: { en: 'Home', hi: 'होम' },
  navServices: { en: 'Services', hi: 'सेवाएं' },
  navFeatures: { en: 'Why Us', hi: 'खासियत' },
  navAbout: { en: 'About Us', hi: 'हमारे बारे में' },
  navContact: { en: 'Contact Us', hi: 'संपर्क करें' },
  navOrder: { en: 'Order & Pay Online', hi: 'ऑनलाइन आर्डर व पेमेंट' },
  
  // CTAs
  ctaApplyNow: { en: 'Apply Online', hi: 'ऑनलाइन आवेदन करें' },
  ctaOrderService: { en: 'Order Service', hi: 'सेवा आर्डर करें' },
  ctaCallNow: { en: 'Call Now', hi: 'कॉल करें' },
  ctaWhatsapp: { en: 'WhatsApp Now', hi: 'व्हाट्सएप करें' },
  ctaGetQuote: { en: 'Get Free Estimate', hi: 'अनुमानित रेट देखें' },
  ctaViewAllServices: { en: 'Explore All 25+ Services', hi: 'सभी 25+ सेवाएं देखें' },
  ctaTrackOrder: { en: 'Track Application', hi: 'आवेदन ट्रैक करें' },

  // Trust badges
  trustHomeService: { en: 'Home Service Available', hi: 'घर बैठे सेवा उपलब्ध' },
  trustFast: { en: 'Super Fast Turnaround', hi: 'सुपर फास्ट सर्विस' },
  trustSecure: { en: '100% Data Privacy', hi: '100% सुरक्षित और गोपनीय' },
  trustOnlinePay: { en: 'Instant Online UPI & QR Pay', hi: 'ऑनलाइन UPI / QR पेमेंट' },
  trustTrusted: { en: 'Trusted by 5000+ Khatima Citizens', hi: '5000+ नागरिकों का भरोसा' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('dream_pixel_lang') as Language;
        if (saved === 'en' || saved === 'hi') {
          return saved;
        }
      } catch {
        // ignore
      }
    }
    return 'en'; // Default to English as per user request, with bilingual cafe services
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('dream_pixel_lang', newLang);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => {
    setLang(lang === 'hi' ? 'en' : 'hi');
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][lang];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
