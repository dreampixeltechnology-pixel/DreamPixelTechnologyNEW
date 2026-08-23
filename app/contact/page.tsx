'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { SERVICES } from '@/lib/data';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function ContactPage() {
  const { lang } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setSubmitted(true);

    // Form direct WhatsApp message
    const msg = encodeURIComponent(
      `Hello Dream Pixel Technology!
Name: ${formData.name}
Phone: ${formData.phone}
Interested in: ${formData.service}
Message: ${formData.message || 'I would like more information.'}`
    );

    // Optional redirect
    setTimeout(() => {
      window.open(`https://wa.me/919412901832?text=${msg}`, '_blank');
    }, 800);
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-slate-100/70 border-b border-slate-200/80 pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-2">
            {lang === 'hi' ? 'संपर्क करें' : 'Get In Touch'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'hi'
              ? 'ड्रीम पिक्सल टेक्नोलॉजी से संपर्क करें'
              : 'Contact Dream Pixel Technology'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            {lang === 'hi'
              ? 'मेलाघाट रोड, कञ्जाबाग, खटीमा (उत्तराखंड) | मोबाइल व व्हाट्सएप: 9412901832'
              : 'Melaghat Road, Kanjabag, Khatima (Uttarakhand) | Mobile & WhatsApp: 9412901832'}
          </p>
        </div>
      </section>

      {/* Main Grid: Details + Interactive Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {lang === 'hi' ? 'दुकान का पता' : 'Shop Address'}
                </h3>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  Melaghat Road, Kanjabag, Khatima
                </p>
                <p className="text-xs text-slate-600">
                  Udham Singh Nagar, Uttarakhand - 262308
                </p>
                <a
                  href="https://maps.google.com/?q=Melaghat+Road+Kanjabag+Khatima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 mt-2"
                >
                  <span>{lang === 'hi' ? 'गूगल मैप पर देखें' : 'View on Google Maps'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {lang === 'hi' ? 'फोन व व्हाट्सएप नंबर' : 'Phone & WhatsApp'}
                </h3>
                <a href="tel:9412901832" className="text-base font-extrabold text-slate-900 hover:text-orange-600 block mt-0.5">
                  +91 9412901832
                </a>
                <p className="text-xs text-slate-500">
                  {lang === 'hi' ? 'कॉल करें या व्हाट्सएप पर डाक्यूमेंट्स भेजें' : 'Call or send document photos via WhatsApp'}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <a
                    href="tel:9412901832"
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    {lang === 'hi' ? 'कॉल करें' : 'Call Now'}
                  </a>
                  <a
                    href="https://wa.me/919412901832?text=Hello%20Dream%20Pixel%20Technology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {lang === 'hi' ? 'ईमेल आईडी' : 'Email Address'}
                </h3>
                <a href="mailto:dreampixeltechnology@gmail.com" className="text-sm font-bold text-slate-900 hover:text-orange-600 block mt-0.5">
                  dreampixeltechnology@gmail.com
                </a>
                <p className="text-xs text-slate-500">
                  Website: dreampixeltechnology.in
                </p>
              </div>
            </div>

            {/* Timings Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {lang === 'hi' ? 'खुलने का समय' : 'Opening Hours'}
                </h3>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {lang === 'hi' ? 'सोमवार से रविवार: सुबह 8:00 - रात 9:00' : 'Monday to Sunday: 8:00 AM - 9:00 PM'}
                </p>
                <p className="text-xs text-emerald-600 font-semibold mt-0.5">
                  {lang === 'hi' ? 'ऑनलाइन व्हाट्सएप सेवा 24x7 एक्टिव' : '24x7 WhatsApp Query intake active'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  {lang === 'hi' ? 'संदेश या कार्य विवरण भेजें' : 'Send an Inquiry / Project Brief'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {lang === 'hi'
                    ? 'नीचे फॉर्म भरें, हम कुछ ही मिनटों में आपसे संपर्क करेंगे।'
                    : 'Fill the form below and we will get back to you promptly.'}
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-900">
                    {lang === 'hi' ? 'धन्यवाद! आपका संदेश प्राप्त हो गया है।' : 'Thank You! Message Received.'}
                  </h3>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    {lang === 'hi'
                      ? 'हम तुरंत आपके नंबर पर संपर्क करेंगे। यदि आवश्यक हो तो आप सीधे 9412901832 पर कॉल भी कर सकते हैं।'
                      : 'We will reach out to you shortly. You can also call us directly at 9412901832.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-bold text-emerald-800 hover:underline"
                  >
                    {lang === 'hi' ? 'नया संदेश भेजें' : 'Send another inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {lang === 'hi' ? 'आपका नाम *' : 'Your Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
                        className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp No *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9412901832"
                        className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {lang === 'hi' ? 'आवश्यक सेवा' : 'Service Required'}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                    >
                      <option value="General Inquiry">
                        {lang === 'hi' ? 'सामान्य जानकारी (General Inquiry)' : 'General Inquiry'}
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.titleEn}>
                          {lang === 'hi' ? s.titleHi : s.titleEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {lang === 'hi' ? 'कार्य विवरण / मैसेज' : 'Details / Specific Requirements'}
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={lang === 'hi' ? 'बताएं आपको क्या कार्य कराना है...' : 'Describe what you need assistance with...'}
                      className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full py-3.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'संदेश भेजें व व्हाट्सएप कनेक्ट करें' : 'Submit & Connect on WhatsApp'}</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{lang === 'hi' ? 'आपकी जानकारी 100% सुरक्षित और निजी रहेगी।' : 'Your contact info remains strictly private and confidential.'}</span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Location Directions Visual Card */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                📍 DreamPixel Technology Location (Khatima)
              </h2>
              <p className="text-xs text-slate-500">
                Melaghat Road, Kanjabag, Khatima, Uttarakhand 262308
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=DreamPixel+Technology+Khatima"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden relative shadow-inner">
            {/* Exact Google Map Embed for DreamPixel Technology */}
            <iframe
              title="DreamPixel Technology Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3492.2889248325137!2d79.96708665797543!3d28.919471385780295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a05149181259dd%3A0x34c51ccb9bbb9720!2sDreamPixel%20Technology!5e0!3m2!1sen!2sin!4v1787467242825!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* Google Review Callout Banner */}
          <div className="mt-6 p-4 rounded-2xl bg-blue-50 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-blue-200 flex items-center justify-center font-black text-lg shrink-0">
                <span className="text-[#4285F4]">G</span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  Rate DreamPixel Technology on Google (गूगल रिव्यू दें)
                </h4>
                <p className="text-[11px] text-slate-600">
                  Scan our official Google QR code or leave a 5-star rating on Google Maps.
                </p>
              </div>
            </div>

            <Link
              href="/reviews"
              className="px-4 py-2 rounded-xl bg-[#4285F4] hover:bg-blue-600 text-white text-xs font-bold shadow-xs transition-colors shrink-0 inline-flex items-center gap-1.5"
            >
              <span>View Google QR &amp; Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
