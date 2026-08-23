'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { useLanguage } from '@/lib/language-context';
import { SERVICES, ServiceItem } from '@/lib/data';
import ServiceIcon from '@/components/ServiceIcon';
import { 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Upload, 
  CheckCircle2, 
  Copy, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  FileText, 
  Globe, 
  Sparkles, 
  IndianRupee,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Send
} from 'lucide-react';

function OrderContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedServiceId = searchParams.get('service');
  const matchedService = preselectedServiceId ? SERVICES.find(s => s.id === preselectedServiceId) : null;

  // Active Mode: 'cyber' | 'digital' | 'direct_pay'
  const [orderMode, setOrderMode] = useState<'cyber' | 'digital' | 'direct_pay'>(() => {
    if (matchedService && matchedService.category === 'digital') {
      return 'digital';
    }
    return 'cyber';
  });

  // Form Fields
  const [selectedServiceId, setSelectedServiceId] = useState(() => {
    return matchedService ? matchedService.id : SERVICES[0].id;
  });
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  
  // Digital Agency specifics
  const [digitalCategory, setDigitalCategory] = useState(() => {
    return matchedService && matchedService.category === 'digital' ? matchedService.titleEn : 'Website Development';
  });
  const [budgetRange, setBudgetRange] = useState('Standard / Business Solution');
  
  // Custom Payment
  const [customAmount, setCustomAmount] = useState('');
  const [paymentNote, setPaymentNote] = useState('Online Cyber / Digital Service');
  
  // Upload & Transaction state
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [transactionId, setTransactionId] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  const upiId = '7830842056@okbizaxis';

  const currentService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  // Dynamic calculated amount based on service or custom
  const getAmountNumber = (): number | null => {
    if (customAmount && Number(customAmount) > 0) {
      return Number(customAmount);
    }
    return null;
  };

  const finalAmount = getAmountNumber();

  // Generate UPI URI
  const upiUri = finalAmount 
    ? `upi://pay?pa=${upiId}&pn=Dream%20Pixel%20Technology&am=${finalAmount}&cu=INR&tn=${encodeURIComponent(
        orderMode === 'direct_pay' ? paymentNote : currentService.titleEn
      )}`
    : `upi://pay?pa=${upiId}&pn=Dream%20Pixel%20Technology&cu=INR&tn=${encodeURIComponent(
        orderMode === 'direct_pay' ? (paymentNote || 'Payment') : currentService.titleEn
      )}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const names = Array.from(e.target.files).map(f => f.name);
      setAttachedFiles(prev => [...prev, ...names]);
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    const newId = `DPT-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedOrderId(newId);
    setOrderSuccess(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    // Prepare WhatsApp Message
    const orderDetails = `*🎉 NEW ORDER & PAYMENT: Dream Pixel Technology*
*Order ID:* ${newId}
*Customer Name:* ${customerName}
*Phone:* ${customerPhone}
*Type:* ${orderMode === 'cyber' ? 'Cyber Cafe Service' : orderMode === 'digital' ? 'Digital/Web Project' : 'Direct Online Payment'}
*Service / Item:* ${orderMode === 'cyber' ? currentService.titleEn : orderMode === 'digital' ? digitalCategory : paymentNote}
*Amount / Plan:* ${finalAmount ? `₹${finalAmount}` : (orderMode === 'digital' ? budgetRange : 'As per service norms')}
*Transaction/UTR Ref:* ${transactionId || 'UPI Direct / Pending Verification'}
*Notes / Brief:* ${projectBrief || 'None'}
*Files Attached:* ${attachedFiles.length > 0 ? attachedFiles.join(', ') : 'Will send on WhatsApp'}`;

    // Forward to WhatsApp
    setTimeout(() => {
      window.open(`https://wa.me/919412901832?text=${encodeURIComponent(orderDetails)}`, '_blank');
    }, 1200);
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-slate-100/70 border-b border-slate-200/80 pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-2">
            {lang === 'hi' ? 'घर बैठे आर्डर एवं ऑनलाइन भुगतान' : 'Online Order & Instant UPI Pay'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'hi'
              ? 'सेवा आर्डर करें या ऑनलाइन पेमेंट करें'
              : 'Order Services or Pay Online'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            {lang === 'hi'
              ? 'सरकारी फॉर्म, जन्म/पैन प्रमाण पत्र, नई वेबसाइट, सोशल मीडिया हैंडलिंग या किसी भी कार्य के लिए यहां से सीधे आर्डर व पेमेंट करें।'
              : 'Submit requirements for citizen services, custom web design, social media marketing, or pay custom bills via UPI.'}
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Order Mode Switcher Tabs */}
        <div className="flex items-center justify-center p-1.5 bg-slate-200/80 rounded-2xl max-w-xl mx-auto mb-8">
          <button
            type="button"
            onClick={() => setOrderMode('cyber')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all text-center ${
              orderMode === 'cyber'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {lang === 'hi' ? '🏛️ सरकारी व कैफे सेवा' : '🏛️ Cyber Cafe'}
          </button>

          <button
            type="button"
            onClick={() => setOrderMode('digital')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all text-center ${
              orderMode === 'digital'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {lang === 'hi' ? '💻 वेबसाइट व सोशल मीडिया' : '💻 Web & Marketing'}
          </button>

          <button
            type="button"
            onClick={() => setOrderMode('direct_pay')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all text-center ${
              orderMode === 'direct_pay'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {lang === 'hi' ? '⚡ डायरेक्ट UPI पेमेंट' : '⚡ Quick UPI Pay'}
          </button>
        </div>

        {orderSuccess ? (
          /* Success Screen */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-lg text-center max-w-2xl mx-auto space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {lang === 'hi' ? 'आर्डर सफलतापूर्वक दर्ज' : 'Order Successfully Placed'}
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">
                {lang === 'hi' ? 'धन्यवाद, आपका आर्डर प्राप्त हो गया है!' : 'Thank You! We Received Your Request.'}
              </h2>
              <p className="text-sm font-semibold text-orange-600 mt-1">
                Order Reference ID: <span className="font-mono">{generatedOrderId}</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs sm:text-sm space-y-2 text-slate-700">
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">{lang === 'hi' ? 'ग्राहक नाम:' : 'Customer:'}</span>
                <span className="font-bold text-slate-900">{customerName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">{lang === 'hi' ? 'फोन / व्हाट्सएप:' : 'Phone:'}</span>
                <span className="font-bold text-slate-900">{customerPhone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">{lang === 'hi' ? 'सेवा:' : 'Service:'}</span>
                <span className="font-bold text-slate-900">
                  {orderMode === 'cyber' ? currentService.titleEn : orderMode === 'digital' ? digitalCategory : paymentNote}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-500">{lang === 'hi' ? 'अनुमानित भुगतान:' : 'Amount:'}</span>
                <span className="font-bold text-orange-600 text-base">₹{finalAmount}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {lang === 'hi'
                ? 'ड्रीम पिक्सल टेक्नोलॉजी टीम आपके नंबर पर संपर्क कर काम तुरंत शुरू करेगी। यदि आपने कोई दस्तावेज अपलोड नहीं किया है तो व्हाट्सएप पर भेज सकते हैं।'
                : 'Our operator will verify your details and begin processing immediately. You can share further documents on WhatsApp.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
              <a
                href={`https://wa.me/919412901832?text=Hello%20Dream%20Pixel,%20Here%20is%20my%20order%20ID%20${generatedOrderId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{lang === 'hi' ? 'व्हाट्सएप पर रसीद खोलें' : 'Chat on WhatsApp with Receipt'}</span>
              </a>

              <button
                onClick={() => {
                  setOrderSuccess(false);
                  setCustomerName('');
                  setCustomerPhone('');
                  setTransactionId('');
                  setAttachedFiles([]);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-all"
              >
                {lang === 'hi' ? 'नया आर्डर करें' : 'Place Another Order'}
              </button>
            </div>
          </div>
        ) : (
          /* Main Order & Payment Layout */
          <form onSubmit={handleCompleteOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Form Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                
                {/* Mode 1: Cyber Cafe Service Selection */}
                {orderMode === 'cyber' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider">
                      <FileText className="w-4 h-4" />
                      <span>{lang === 'hi' ? '1. आवश्यक सेवा का चयन करें' : '1. Select Service'}</span>
                    </div>

                    <div>
                      <select
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="w-full p-3.5 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-hidden"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.titleEn} ({s.titleHi}) — {s.priceEstimate}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Selected Service Quick Badge */}
                    <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-200 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <ServiceIcon name={currentService.iconName} className="w-5 h-5" />
                      </div>
                      <div className="flex-1 text-xs">
                        <h4 className="font-bold text-slate-900">
                          {currentService.titleEn}
                        </h4>
                        <p className="text-orange-700 font-medium">
                          {currentService.titleHi}
                        </p>
                        <p className="text-slate-600 mt-1">
                          {currentService.descriptionEn}
                        </p>
                        <div className="flex items-center gap-4 mt-2 font-semibold">
                          <span className="text-orange-700">Fee: {currentService.priceEstimate}</span>
                          <span className="text-emerald-700">Turnaround: {currentService.turnaroundEn} ({currentService.turnaroundHi})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Mode 2: Website & Digital Agency */}
                {orderMode === 'digital' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider">
                      <Globe className="w-4 h-4" />
                      <span>{lang === 'hi' ? '1. अपनी डिजिटल जरूरत बताएं' : '1. Digital Agency Project Brief'}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {lang === 'hi' ? 'प्रोजेक्ट प्रकार' : 'Project Category'}
                        </label>
                        <select
                          value={digitalCategory}
                          onChange={(e) => setDigitalCategory(e.target.value)}
                          className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm outline-hidden"
                        >
                          <option value="Website Development">Website Development (दुकान / बिजनेस वेबसाइट)</option>
                          <option value="Social Media Management">Social Media Handling (FB, Insta, YouTube)</option>
                          <option value="Digital Marketing & Ads">Digital Marketing & Meta/Google Ads</option>
                          <option value="Video Editing & Reels">Video Editing & Reels Creation</option>
                          <option value="Google Map Business Listing">Google Map Business Listing (GMB)</option>
                          <option value="E-Commerce Store">E-Commerce Store & Online Payment Setup</option>
                          <option value="Business WhatsApp Automation">Business WhatsApp Automation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {lang === 'hi' ? 'प्रोजेक्ट पैकेज' : 'Project Tier / Requirement'}
                        </label>
                        <select
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm outline-hidden"
                        >
                          <option value="Starter / Basic Package">Starter / Basic Package (बेसिक / स्टार्टर)</option>
                          <option value="Standard / Business Growth">Standard / Business Growth (स्टैंडर्ड / बिजनेस)</option>
                          <option value="Premium / Complete Agency Solution">Premium / Complete Agency Solution (प्रीमियम / सम्पूर्ण)</option>
                          <option value="Custom Requirement">Custom Requirement (कस्टम आवश्यकता)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Mode 3: Direct Custom UPI Pay */}
                {orderMode === 'direct_pay' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider">
                      <IndianRupee className="w-4 h-4" />
                      <span>{lang === 'hi' ? '1. भुगतान राशि दर्ज करें' : '1. Enter Amount'}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {lang === 'hi' ? 'भुगतान राशि (₹) (वैकल्पिक)' : 'Amount in Rupees (₹) (Optional)'}
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3.5 text-slate-400 font-bold">₹</span>
                          <input
                            type="number"
                            min="1"
                            value={customAmount}
                            onChange={(e) => setCustomAmount(e.target.value)}
                            placeholder="Enter amount (e.g. 100)"
                            className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-bold outline-hidden focus:border-orange-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {lang === 'hi' ? 'भुगतान का कारण / विवरण' : 'Purpose / Note'}
                        </label>
                        <input
                          type="text"
                          value={paymentNote}
                          onChange={(e) => setPaymentNote(e.target.value)}
                          placeholder="e.g. PAN card fee / Print payment"
                          className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Customer Contact Info */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider">
                    <Smartphone className="w-4 h-4" />
                    <span>{lang === 'hi' ? '2. आपकी संपर्क जानकारी' : '2. Your Contact Details'}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {lang === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={lang === 'hi' ? 'उदा. रोहित सिंह' : 'e.g. Rohit Singh'}
                        className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'WhatsApp Number *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="9412901832"
                        className="w-full p-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 bg-white text-slate-900 text-sm outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {lang === 'hi' ? 'कोई विशेष निर्देश / विवरण (Optional)' : 'Special Instructions / Requirements'}
                    </label>
                    <textarea
                      rows={2}
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                      placeholder={lang === 'hi' ? 'कोई खास जानकारी या नोट लिखना चाहें तो लिखें...' : 'Add any specific requirements or notes...'}
                      className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm outline-hidden"
                    />
                  </div>
                </div>

                {/* Step 3: Document Attachments */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider">
                      <Upload className="w-4 h-4" />
                      <span>{lang === 'hi' ? '3. दस्तावेज या फोटो अटैच करें' : '3. Attach Documents / Files'}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {lang === 'hi' ? 'वैकल्पिक (व्हाट्सएप पर भी भेज सकते हैं)' : 'Optional (Can send on WhatsApp too)'}
                    </span>
                  </div>

                  <div className="border-2 border-dashed border-slate-300 hover:border-orange-400 rounded-2xl p-4 text-center bg-slate-50/50 transition-colors">
                    <input
                      type="file"
                      id="doc-upload"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="doc-upload" className="cursor-pointer flex flex-col items-center gap-1.5">
                      <Upload className="w-6 h-6 text-slate-400" />
                      <span className="text-xs font-bold text-slate-700">
                        {lang === 'hi' ? 'फाइलें चुनें (PDF, JPG, PNG)' : 'Select Files (PDF, JPG, PNG)'}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Aadhaar, Marksheet, Photo, or Project Docs
                      </span>
                    </label>
                  </div>

                  {attachedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {attachedFiles.map((file, i) => (
                        <span key={i} className="text-xs font-semibold bg-orange-50 text-orange-800 px-2.5 py-1 rounded-lg border border-orange-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          {file}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Step 4: UTR / Reference ID if already paid */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {lang === 'hi' ? 'UPI रेफरेंस / UTR नंबर (यदि पहले ही पे कर दिया है)' : 'UPI Ref / UTR No (If already paid)'}
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g. 423891048201 or GPay Transaction ID"
                    className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Live QR Code & UPI Payment Hub */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-7 text-white border border-slate-700 shadow-xl space-y-5">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-3.5">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-orange-400" />
                    <h3 className="font-extrabold text-white text-base">
                      {lang === 'hi' ? 'ऑनलाइन UPI भुगतान' : 'Instant UPI Pay'}
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    Verified Merchant
                  </span>
                </div>

                {/* Amount Display */}
                <div className="text-center py-2.5 px-3 bg-slate-800/80 rounded-2xl border border-slate-700">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block">
                    {lang === 'hi' ? 'भुगतान योग्य राशि' : 'Payable Amount'}
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-orange-400 mt-0.5">
                    {finalAmount ? `₹${finalAmount}` : (lang === 'hi' ? 'स्कैन कर भुगतान करें' : 'Scan to Pay')}
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Dream Pixel Technology (UPI Verified)
                  </span>
                </div>

                {/* Dynamic QR Code Box */}
                <div className="bg-white p-4 rounded-2xl text-slate-900 flex flex-col items-center justify-center shadow-md">
                  <div className="p-2 border-2 border-slate-900 rounded-xl">
                    <QRCodeSVG
                      value={upiUri}
                      size={180}
                      level="M"
                      includeMargin={false}
                    />
                  </div>
                  <p className="text-[11px] font-bold text-slate-600 mt-2 text-center">
                    {lang === 'hi' ? 'किसी भी UPI ऐप से स्कैन करें (GPay, PhonePe, Paytm)' : 'Scan with GPay / PhonePe / Paytm / BHIM'}
                  </p>
                </div>

                {/* UPI ID Copy Bar */}
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-between gap-2">
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-slate-400 block uppercase tracking-wider">UPI VPA:</span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-white truncate block">
                      {upiId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shrink-0 transition-colors flex items-center gap-1"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? (lang === 'hi' ? 'कॉपी हुआ' : 'Copied') : (lang === 'hi' ? 'कॉपी' : 'Copy')}</span>
                  </button>
                </div>

                {/* Mobile Direct UPI Pay button */}
                <a
                  href={upiUri}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold text-center inline-flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'मोबाइल में UPI ऐप खोलें' : 'Open UPI App on Phone'}</span>
                </a>

                {/* Submit Final Order Button */}
                <button
                  type="submit"
                  id="final-order-submit-btn"
                  className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'आर्डर कन्फर्म करें व रसीद पाएं' : 'Confirm Order & Submit Receipt'}</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Secure Transaction & Instant Support</span>
                </div>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading order portal...</div>}>
      <OrderContent />
    </Suspense>
  );
}
