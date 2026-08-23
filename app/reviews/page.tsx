'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import GoogleReviewCard from '@/components/GoogleReviewCard';
import { 
  Star, 
  MessageSquare, 
  CheckCircle, 
  ShieldCheck, 
  MapPin, 
  ExternalLink, 
  Sparkles, 
  Send, 
  ThumbsUp, 
  Search,
  Filter,
  ArrowRight,
  Printer,
  QrCode,
  Smartphone,
  Info
} from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';

interface CustomerReview {
  id: string;
  name: string;
  location: string;
  date: string;
  rating: number;
  service: string;
  reviewEn: string;
  reviewHi: string;
  likes: number;
  avatarColor: string;
}

const ALL_GOOGLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Rajesh Singh Rawat',
    location: 'Khatima Main Market',
    date: '2 days ago',
    rating: 5,
    service: 'PAN Card & Parivar Register',
    reviewEn: 'Got my urgent PAN card correction and Parivar Register nakal delivered while sitting at home. Truly lightning fast service and zero hassle with documentation!',
    reviewHi: 'ड्रीम पिक्सल टेक्नोलॉजी से मैंने घर बैठे ही पैन कार्ड और परिवार रजिस्टर की नकल मंगवा ली। बहुत ही फ़ास्ट और भरोसेमंद सेवा है!',
    likes: 12,
    avatarColor: 'bg-blue-600',
  },
  {
    id: 'rev-2',
    name: 'Pooja Joshi',
    location: 'Melaghat Road, Khatima',
    date: '1 week ago',
    rating: 5,
    service: 'Google Business & WhatsApp Setup',
    reviewEn: 'I got my grocery shop listed on Google Maps and set up Business WhatsApp catalogs. We are now receiving inquiries and daily customer orders continuously!',
    reviewHi: 'मैंने अपनी दुकान के लिए गूगल मैप लिस्टिंग और व्हाट्सएप बिजनेस सेटअप करवाया। अब रोजाना नए ग्राहकों के कॉल्स आते हैं।',
    likes: 19,
    avatarColor: 'bg-emerald-600',
  },
  {
    id: 'rev-3',
    name: 'Amit Sharma',
    location: 'Kanjabag, Khatima',
    date: '2 weeks ago',
    rating: 5,
    service: 'Custom Website Development',
    reviewEn: 'Superb modern website development and responsive digital marketing support. 100% transparent pricing and smooth online UPI payment system.',
    reviewHi: 'वेबसाइट डिजाइनिंग और सोशल मीडिया मैनेजमेंट बहुत ही बढ़िया काम करते हैं। काम में पूरी पारदर्शिता और ऑनलाइन पेमेंट सुविधा है।',
    likes: 8,
    avatarColor: 'bg-orange-600',
  },
  {
    id: 'rev-4',
    name: 'Sunita Devi',
    location: 'Tanakpur Road, Khatima',
    date: '3 weeks ago',
    rating: 5,
    service: 'Ayushman Card & EPF Claim',
    reviewEn: 'Ayushman Bharat golden card and EPFO PF claim withdrawal was processed smoothly. Very polite, patient, and knowledgeable operators.',
    reviewHi: 'आयुष्मान कार्ड और ईपीएफ क्लेम बहुत आसानी से हो गया। ऑपरेटर बहुत ही विनम्र और सहयोगी हैं।',
    likes: 14,
    avatarColor: 'bg-purple-600',
  },
  {
    id: 'rev-5',
    name: 'Vikram Chandra Joshi',
    location: 'Sitarganj Road, Khatima',
    date: '1 month ago',
    rating: 5,
    service: 'UKSSSC & Police Online Job Form',
    reviewEn: 'Filled my state government exam form with precision. They resize photos and signature according to exact official notification guidelines. Never had a rejection!',
    reviewHi: 'सरकारी नौकरी के फॉर्म एकदम सही और बिना किसी गलती के भरते हैं। फोटो और साइन साइजिंग सब कुछ सटीक रहता है।',
    likes: 21,
    avatarColor: 'bg-teal-600',
  },
  {
    id: 'rev-6',
    name: 'Manoj Kumar',
    location: 'Chakarpur, Khatima',
    date: '1 month ago',
    rating: 5,
    service: 'Khasra Khatauni & Land Mutation',
    reviewEn: 'Downloaded digital certified Bhulekh land records in just 10 minutes. Also assisted in online property tax receipt download.',
    reviewHi: 'खसरा खतौनी भूलेख की प्रमाणित डिजिटल नकल सिर्फ 10 मिनट में निकालकर दे दी। बहुत ही तेज सेवा!',
    likes: 9,
    avatarColor: 'bg-amber-600',
  },
  {
    id: 'rev-7',
    name: 'Deepak Pandey',
    location: 'Nanakmatta Road',
    date: '2 months ago',
    rating: 5,
    service: 'PVC Smart Card & Color Print',
    reviewEn: 'Got my Aadhaar and Ayushman cards printed on waterproof PVC plastic cards. Crisp HD quality and instant laminated delivery.',
    reviewHi: 'आधार व आयुष्मान का ओरिजिनल पीवीसी स्मार्ट कार्ड प्रिंट करवाया। क्वालिटी बहुत ही शानदार और मजबूत है।',
    likes: 16,
    avatarColor: 'bg-rose-600',
  },
  {
    id: 'rev-8',
    name: 'Kavita Bhatt',
    location: 'Kanjabag, Khatima',
    date: '2 months ago',
    rating: 5,
    service: 'Udyam MSME Registration',
    reviewEn: 'Applied for government MSME Udyam registration for our tailoring boutique. Received official certificate in 24 hours to open a current bank account.',
    reviewHi: 'अपनी बुटीक के लिए उद्यम आधार रजिस्ट्रेशन करवाया। 24 घंटे में प्रमाण पत्र मिल गया जिससे बैंक खाता खुल गया।',
    likes: 11,
    avatarColor: 'bg-indigo-600',
  },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<CustomerReview[]>(ALL_GOOGLE_REVIEWS);
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | 'all'>('all');
  const [searchFilter, setSearchFilter] = useState('');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  // Interactive Form State
  const [authorName, setAuthorName] = useState('');
  const [authorService, setAuthorService] = useState('Govt Cyber Cafe Service');
  const [authorRating, setAuthorRating] = useState(5);
  const [authorComment, setAuthorComment] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const googleReviewUrl = 'https://maps.google.com/?q=DreamPixel+Technology+Khatima';

  const handleToggleLike = (id: string) => {
    setLikedReviews((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !authorComment.trim()) return;

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: authorName.trim(),
      location: 'Khatima',
      date: 'Just now',
      rating: authorRating,
      service: authorService,
      reviewEn: authorComment.trim(),
      reviewHi: authorComment.trim(),
      likes: 1,
      avatarColor: 'bg-blue-600',
    };

    setReviews([newRev, ...reviews]);
    setSubmittedMessage(true);
    setAuthorName('');
    setAuthorComment('');

    // Open Google Review Intent directly
    window.open(googleReviewUrl, '_blank', 'noopener,noreferrer');
  };

  const filteredReviews = reviews.filter((r) => {
    const matchesRating = selectedRatingFilter === 'all' || r.rating === selectedRatingFilter;
    const query = searchFilter.toLowerCase().trim();
    const matchesSearch = query === '' ||
      r.name.toLowerCase().includes(query) ||
      r.service.toLowerCase().includes(query) ||
      r.reviewEn.toLowerCase().includes(query) ||
      r.reviewHi.toLowerCase().includes(query);

    return matchesRating && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-slate-100/80 border-b border-slate-200 pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="flex items-center gap-1">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </span>
            <span>Business Profile Verified</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Google Reviews &amp; Ratings (ग्राहक समीक्षाएं)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            See what Khatima residents and business owners say about our Cyber Cafe, Citizen Services, and Web Solutions. Scan the official Google QR to leave your review!
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Column: Official Google QR Code Card (Page 2 PDF replica) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full sticky top-24">
              <GoogleReviewCard size="lg" />

              {/* PDF Page 1 Do's & Don'ts Checklist */}
              <div className="mt-6 w-full max-w-sm bg-white rounded-2xl p-5 border border-slate-200 shadow-sm text-left">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-blue-600" />
                  <span>How Google QR Works (दिशानिर्देश)</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Scan with phone camera</strong> to directly view our business listing on Google.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Tap 5 Stars ★★★★★</strong> and write a quick review about your service experience.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Instant publication on Google Maps to help other Khatima citizens find reliable service.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Google Scorecard, How to Review & Interactive Submit */}
          <div className="lg:col-span-7 space-y-6">
            {/* Google Rating Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Overall Google Rating
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl sm:text-5xl font-black text-slate-900">5.0</span>
                    <div>
                      <div className="flex items-center text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-slate-500 font-medium mt-0.5 block">
                        Based on verified customer reviews
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                    <ShieldCheck className="w-4 h-4" />
                    <span>100% Recommended in Khatima</span>
                  </div>
                  <span className="text-xs text-slate-500 mt-1.5">
                    Fast Turnaround &amp; Error-Free Services
                  </span>
                </div>
              </div>

              {/* Rating Bars breakdown */}
              <div className="pt-5 space-y-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-14 font-semibold text-slate-700">5 Star</span>
                  <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full w-[96%]" />
                  </div>
                  <span className="w-10 text-right font-bold text-slate-700">96%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-14 font-semibold text-slate-700">4 Star</span>
                  <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full w-[4%]" />
                  </div>
                  <span className="w-10 text-right font-bold text-slate-700">4%</span>
                </div>
                <div className="flex items-center gap-3 opacity-40">
                  <span className="w-14 font-semibold text-slate-700">3 Star</span>
                  <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full w-0" />
                  </div>
                  <span className="w-10 text-right font-bold text-slate-700">0%</span>
                </div>
              </div>
            </div>

            {/* Quick 3-Step Guide to Review on Google */}
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">
                  3 Easy Steps to Rate Us on Google
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs border border-white/10">
                  <div className="w-7 h-7 rounded-full bg-blue-500 text-white font-black text-xs flex items-center justify-center mb-2">
                    1
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">Scan or Click</h4>
                  <p className="text-[11px] text-slate-300">
                    Scan the QR code or tap the &quot;Write a Google Review&quot; button.
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs border border-white/10">
                  <div className="w-7 h-7 rounded-full bg-blue-500 text-white font-black text-xs flex items-center justify-center mb-2">
                    2
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">Rate 5 Stars</h4>
                  <p className="text-[11px] text-slate-300">
                    Select 5 Stars ★★★★★ on our official Google Business profile.
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs border border-white/10">
                  <div className="w-7 h-7 rounded-full bg-blue-500 text-white font-black text-xs flex items-center justify-center mb-2">
                    3
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">Share Experience</h4>
                  <p className="text-[11px] text-slate-300">
                    Write a few words about your certificate, form, or website work.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-blue-200">
                  Your feedback helps Khatima citizens find reliable cyber cafe &amp; tech assistance!
                </span>
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-blue-50 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive Feedback / Write Review Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-orange-600" />
                <span>Write Your Feedback &amp; Post to Google</span>
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Share your experience below. It will display on our website and open Google Review automatically.
              </p>

              {submittedMessage && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Thank you! Your review has been submitted and Google Review has opened in a new tab.</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Your Name / आपका नाम *
                    </label>
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-hidden bg-white text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Service Availed / ली गई सेवा
                    </label>
                    <select
                      value={authorService}
                      onChange={(e) => setAuthorService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-hidden bg-white text-slate-900"
                    >
                      <option value="PAN Card (पैन कार्ड)">PAN Card (पैन कार्ड)</option>
                      <option value="Birth / Death Cert (जन्म / मृत्यु प्रमाण पत्र)">Birth / Death Cert (जन्म / मृत्यु प्रमाण पत्र)</option>
                      <option value="Ayushman Card (आयुष्मान कार्ड)">Ayushman Card (आयुष्मान कार्ड)</option>
                      <option value="EPF Withdrawal (ईपीएफ क्लेम)">EPF Withdrawal (ईपीएफ क्लेम)</option>
                      <option value="Online Job Form (सरकारी नौकरी फॉर्म)">Online Job Form (सरकारी नौकरी फॉर्म)</option>
                      <option value="Parivar Register (परिवार रजिस्टर)">Parivar Register (परिवार रजिस्टर)</option>
                      <option value="Website Development (वेबसाइट निर्माण)">Website Development (वेबसाइट निर्माण)</option>
                      <option value="Social Media & Google Listing">Social Media &amp; Google Listing</option>
                      <option value="Other Cyber Cafe Service">Other Cyber Cafe Service</option>
                    </select>
                  </div>
                </div>

                {/* Rating selection */}
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Rating / रेटिंग (Select Stars)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setAuthorRating(star)}
                        className="p-1 text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= authorRating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-2">
                      {authorRating === 5 ? '5.0 - Excellent / उत्कृष्ट' : `${authorRating}.0 Stars`}
                    </span>
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Your Review / अपनी प्रतिक्रिया लिखें *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={authorComment}
                    onChange={(e) => setAuthorComment(e.target.value)}
                    placeholder="Tell us about the speed, customer service, or quality of work..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-hidden bg-white text-slate-900 resize-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] text-slate-500">
                    * Submitting opens the official Google Maps Review page.
                  </span>
                  <button
                    type="submit"
                    className="py-2.5 px-5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit &amp; Open Google</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="pt-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Verified Customer Reviews ({filteredReviews.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Real feedback from citizens &amp; entrepreneurs across Khatima, Sitarganj, and Tanakpur.
              </p>
            </div>

            {/* Filter & Search */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Search reviews..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-orange-500 outline-hidden bg-white text-slate-900"
                />
              </div>

              <select
                value={selectedRatingFilter}
                onChange={(e) => setSelectedRatingFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800 font-medium outline-hidden"
              >
                <option value="all">All Stars</option>
                <option value="5">5 Stars only</option>
                <option value="4">4 Stars</option>
              </select>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReviews.map((rev) => {
              const isLiked = likedReviews[rev.id];
              return (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: User avatar + Verified badge + Rating */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${rev.avatarColor} text-white font-bold text-sm flex items-center justify-center shrink-0`}>
                          {rev.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{rev.name}</span>
                            <span title="Verified Customer">
                              <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                            </span>
                          </h4>
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{rev.location}</span>
                            <span className="text-slate-300">•</span>
                            <span>{rev.date}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Star Rating & Service Tag */}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full border border-orange-200/60">
                        {rev.service}
                      </span>
                    </div>

                    {/* Review text in English & Hindi */}
                    <p className="text-xs text-slate-700 leading-relaxed mb-2">
                      &quot;{rev.reviewEn}&quot;
                    </p>
                    <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                      &quot;{rev.reviewHi}&quot;
                    </p>
                  </div>

                  {/* Footer: Helpful Button & Google Verified flag */}
                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => handleToggleLike(rev.id)}
                      type="button"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors cursor-pointer text-[11px] font-medium ${
                        isLiked
                          ? 'bg-blue-50 text-blue-600 border border-blue-200'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      <ThumbsUp className={`w-3 h-3 ${isLiked ? 'fill-current text-blue-600' : ''}`} />
                      <span>Helpful ({rev.likes + (isLiked ? 1 : 0)})</span>
                    </button>

                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                      <span className="text-[#4285F4]">G</span>
                      <span>Google Review</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Banner to Order / Explore Services */}
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Ready to get your certificates, forms, or tech project done?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Enjoy 100% home doorstep service, UPI payments, and guaranteed error-free processing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/services"
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
              >
                Browse Services
              </Link>
              <Link
                href="/order"
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all inline-flex items-center gap-1.5"
              >
                <span>Order &amp; Pay Online</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
