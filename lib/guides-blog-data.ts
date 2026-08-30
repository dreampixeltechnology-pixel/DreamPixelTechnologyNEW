export interface GuideArticle {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  category: 'edistrict' | 'exam' | 'pvc' | 'tools' | 'identity';
  categoryLabelEn: string;
  categoryLabelHi: string;
  readTime: string;
  publishedDate: string;
  author: string;
  summaryEn: string;
  summaryHi: string;
  tags: string[];
  recommendedToolId: string;
  recommendedToolName: string;
  sections: {
    headingEn: string;
    headingHi: string;
    contentEn: string[];
    contentHi: string[];
    tipEn?: string;
    tipHi?: string;
  }[];
  checklist?: {
    titleEn: string;
    titleHi: string;
    itemsEn: string[];
    itemsHi: string[];
  };
  faqs: {
    qEn: string;
    qHi: string;
    aEn: string;
    aHi: string;
  }[];
}

export const GUIDE_CATEGORIES = [
  { id: 'all', nameEn: 'All Guides & Blog', nameHi: 'सभी गाइड व लेख' },
  { id: 'edistrict', nameEn: 'eDistrict & Certificates', nameHi: 'ई-डिस्ट्रिक्ट व प्रमाण पत्र' },
  { id: 'exam', nameEn: 'Govt Exams & Photo Rules', nameHi: 'सरकारी परीक्षा व फोटो नियम' },
  { id: 'pvc', nameEn: 'PVC Cards & Printing', nameHi: 'पीवीसी कार्ड व प्रिंटिंग' },
  { id: 'identity', nameEn: 'Aadhaar, PAN & Schemes', nameHi: 'आधार, पैन व सरकारी योजनाएं' },
  { id: 'tools', nameEn: 'PDF & Tech Tutorials', nameHi: 'पीडीएफ व डिजिटल टिप्स' },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'edistrict-certificates-guide',
    slug: 'edistrict-certificates-guide',
    titleEn: 'Uttarakhand eDistrict Guide: How to Apply for Income, Domicile & Caste Certificates',
    titleHi: 'उत्तराखंड ई-डिस्ट्रिक्ट गाइड: आय, मूल निवास व जाति प्रमाण पत्र ऑनलाइन आवेदन कैसे करें',
    category: 'edistrict',
    categoryLabelEn: 'eDistrict & Certificates',
    categoryLabelHi: 'ई-डिस्ट्रिक्ट व प्रमाण पत्र',
    readTime: '6 min read',
    publishedDate: 'January 2026',
    author: 'Dream Pixel Cyber Cafe Experts',
    summaryEn: 'Complete step-by-step citizen guide for Uttarakhand eDistrict portal applications (edistrict.uk.gov.in) with exact document checklist, affidavit format, and verification workflow.',
    summaryHi: 'उत्तराखंड ई-डिस्ट्रिक्ट पोर्टल से आय, मूल निवास और जाति प्रमाण पत्र आवेदन की पूरी प्रक्रिया, आवश्यक दस्तावेज लिस्ट, शपथ पत्र और तहसीलदार सत्यापन नियम।',
    tags: ['Uttarakhand eDistrict', 'Income Certificate', 'Mool Niwas', 'Caste Certificate', 'Khatima Tehsil'],
    recommendedToolId: 'merge-pdf',
    recommendedToolName: 'Merge Documents to Single PDF',
    sections: [
      {
        headingEn: '1. Understand the 3 Core Citizen Certificates',
        headingHi: '1. मुख्य तीन प्रमाण पत्रों का महत्व',
        contentEn: [
          'Income Certificate (आय प्रमाण पत्र): Required for scholarships, college fee concessions, EWS reservations, and government welfare pension schemes. Valid for 6 months.',
          'Domicile / Mool Niwas (स्थाई / मूल निवास प्रमाण पत्र): Proves permanent residency in Uttarakhand. Required for state government jobs (UKSSSC, UKPSC, Police) and admission quota. Valid for lifetime.',
          'Caste Certificate (जाति प्रमाण पत्र - SC/ST/OBC/EWS): Verifies social category for affirmative action and government benefits.'
        ],
        contentHi: [
          'आय प्रमाण पत्र (Income Certificate): छात्रवृत्ति, कॉलेज फीस छूट, EWS आरक्षण व पेंशन योजनाओं हेतु अनिवार्य। वैधता: 6 माह।',
          'मूल / स्थाई निवास प्रमाण पत्र (Domicile): उत्तराखंड में स्थाई निवास का प्रमाण। राज्य स्तरीय नौकरियों (UKSSSC, पुलिस भर्ती) व कॉलेज कोटा हेतु जरूरी। वैधता: आजीवन।',
          'जाति प्रमाण पत्र (SC/ST/OBC/EWS): सरकारी आरक्षण व योजनाओं के लाभ हेतु आवश्यक।'
        ],
        tipEn: 'Pro Tip: Apply at least 15 days before your job form deadline to account for Tehsil Patwari / Lekhpal verification timelines.',
        tipHi: 'महत्वपूर्ण टिप: किसी भी भर्ती फॉर्म की अंतिम तिथि से कम से कम 15 दिन पहले आवेदन करें ताकि लेखपाल व तहसीलदार स्तर पर समय पर रिपोर्ट लग सके।'
      },
      {
        headingEn: '2. Step-by-Step Online Application Workflow',
        headingHi: '2. ऑनलाइन आवेदन की चरणबद्ध प्रक्रिया',
        contentEn: [
          'Step 1: Visit edistrict.uk.gov.in or visit Dream Pixel Technology Cyber Cafe Khatima with original papers.',
          'Step 2: Create citizen login or CSC VLE login using active mobile number and Aadhaar OTP.',
          'Step 3: Fill applicant details (Name, Father/Spouse name, Tehsil: Khatima, District: Udham Singh Nagar, Gram Panchayat / Ward).',
          'Step 4: Upload all documents scanned clearly below 200KB per file (use our free PDF Compressor tool).',
          'Step 5: Pay official portal fee (approx ₹30-₹50) and save Application Tracking Number (Application ID).'
        ],
        contentHi: [
          'चरण 1: edistrict.uk.gov.in पोर्टल पर जाएं या अपने मूल दस्तावेजों के साथ ड्रीम पिक्सल टेक्नोलॉजी खटीमा पर आएं।',
          'चरण 2: अपने आधार से लिंक मोबाइल नंबर द्वारा सिटीजन या सीएससी लॉगिन करें।',
          'चरण 3: आवेदक की जानकारी भरें (नाम, पिता/पति का नाम, तहसील: खटीमा, जिला: उधम सिंह नगर, ग्राम पंचायत/वार्ड)।',
          'चरण 4: सभी आवश्यक दस्तावेज 200KB से कम के साफ पीडीएफ में अपलोड करें (हमारे मुफ्त कंप्रेसर टूल का उपयोग करें)।',
          'चरण 5: पोर्टल फीस का भुगतान करें और एप्लीकेशन ट्रैकिंग नंबर (आवेदन संख्या) सुरक्षित रखें।'
        ]
      }
    ],
    checklist: {
      titleEn: 'Essential Document Checklist (Keep Ready Before Applying)',
      titleHi: 'आवश्यक दस्तावेजों की चेकलिस्ट (आवेदन से पहले तैयार रखें)',
      itemsEn: [
        'Aadhaar Card (Applicant + Head of Family)',
        'Certified Copy of Parivar Register Nakal (परिवार रजिस्टर की नकल)',
        'Class 1st, 5th, 8th or 10th Uttarakhand School Marksheet (for Domicile)',
        'Land Registry / Khatoni / Electricity Bill / House Tax Receipt',
        'Self-declaration income affidavit on plain paper / notarized stamp',
        'Recent Color Passport Size Photograph (White background)'
      ],
      itemsHi: [
        'आधार कार्ड (आवेदक व परिवार के मुखिया का)',
        'ग्राम पंचायत या नगर पालिका से जारी परिवार रजिस्टर की प्रमाणित नकल',
        'उत्तराखंड के स्कूल से कक्षा 1, 5, 8 या 10वीं की अंकतालिका (मूल निवास हेतु)',
        'जमीन की खतौनी / रजिस्ट्री / बिजली का बिल / मकान टैक्स रसीद',
        'स्वप्रमाणित आय घोषणा पत्र या नोटरी शपथ पत्र',
        'हाल की खींची गई पासपोर्ट साइज कलर फोटो (सफेद बैकग्राउंड)'
      ]
    },
    faqs: [
      {
        qEn: 'How long does Tehsil Khatima take to approve eDistrict certificates?',
        qHi: 'खटीमा तहसील द्वारा प्रमाण पत्र जारी होने में कितना समय लगता है?',
        aEn: 'Usually 3 to 7 working days. Once Patwari/Lekhpal verification is submitted, Tehsildar digitally signs the certificate, which can be downloaded instantly from the portal or printed at our center on watermarked bond paper.',
        aHi: 'सामान्यतः 3 से 7 कार्य दिवस। पटवारी रिपोर्ट लगने के बाद तहसीलदार द्वारा डिजिटल हस्ताक्षर होते ही सर्टिफिकेट डाउनलोड व प्रिंट किया जा सकता है।'
      }
    ]
  },
  {
    id: 'ssc-upsc-exam-photo-rules',
    slug: 'ssc-upsc-exam-photo-rules',
    titleEn: 'SSC, UPSC & Police Form Photo & Sign Rules (2025-2026): Prevent 100% Form Rejections',
    titleHi: 'SSC, UPSC व पुलिस भर्ती फॉर्म फोटो-साइन नियम (2025-2026): फॉर्म रिजेक्शन से कैसे बचें',
    category: 'exam',
    categoryLabelEn: 'Govt Exams & Photo Rules',
    categoryLabelHi: 'सरकारी परीक्षा व फोटो नियम',
    readTime: '5 min read',
    publishedDate: 'February 2026',
    author: 'Govt Recruitment Advisors',
    summaryEn: 'Detailed rules on live webcam captures vs uploaded photos, Date of Photo (DOP) mandates, pure white background requirements, and exact pixel/KB limits for SSC CGL, CHSL, GD, Police, and UPSC.',
    summaryHi: 'एसएससी, यूपीएससी, उत्तराखंड पुलिस और बैंक भर्ती के नए नियमों के तहत लाइव फोटो, DOP तारीख, 20-50KB साइज और सफेद बैकग्राउंड के कड़े नियमों की पूरी जानकारी।',
    tags: ['SSC Photo Resizer', 'UPSC Signature Size', 'DOP Photo Stamp', 'Govt Form Guidelines'],
    recommendedToolId: 'ai-passport-photo',
    recommendedToolName: 'AI Passport Photo Maker with DOP',
    sections: [
      {
        headingEn: '1. Why 40% of Online Exam Forms Get Rejected on Photos',
        headingHi: '1. फॉर्म रिजेक्ट होने के 4 सबसे बड़े कारण',
        contentEn: [
          'Dark / Patterned Background: Portals require pure white or light off-white background. Colored curtains or outdoor backgrounds trigger automated AI rejection.',
          'Selfies / Angled Photos: Photos taken from high or low angles or wearing sunglasses, caps, or heavy shadows are disallowed.',
          'Missing Date of Photo (DOP): When notifications state "Photograph not older than 3 months with Date of Capture printed", omitting DOP leads to immediate disqualification.',
          'Blurry Signatures: Signatures scanned from lined notebook paper with blue ink smudges fail clarity checks. Only black/blue ballpoint pen on plain white paper is compliant.'
        ],
        contentHi: [
          'रंगीन या परछाईं वाला बैकग्राउंड: सरकारी AI पोर्टल केवल सादा सफेद बैकग्राउंड स्वीकार करते हैं। पर्दे या कमरे की दीवार का बैकग्राउंड रिजेक्ट हो जाता है।',
          'तिरछी सेल्फी व चश्मा/टोपी: सामने देखते हुए 70-80% चेहरे वाली सीधी फोटो ही मान्य है।',
          'फोटो पर तारीख (DOP) न होना: नोटिफिकेशन के अनुसार 3 महीने से अधिक पुरानी फोटो न होने का प्रमाण देने के लिए तारीख लिखना जरूरी होता है।',
          'कागज की लाइनों वाला धुंधला हस्ताक्षर: सादे सफेद कागज पर काले/नीले बॉलपेन से साफ साइन ही अपलोड करें।'
        ]
      },
      {
        headingEn: '2. Exact Official Dimensions & Presets Cheat Sheet',
        headingHi: '2. आधिकारिक साइज व पिक्सल तालिका',
        contentEn: [
          'SSC (Staff Selection Commission): Photo = 20 KB to 50 KB (200x230 px) | Signature = 10 KB to 20 KB (140x60 px).',
          'UPSC (Union Public Service Commission): Photo = 20 KB to 300 KB (Min 350x350 px) | Signature = 20 KB to 300 KB (Min 350x350 px).',
          'UKSSSC / Uttarakhand Police: Photo = 20 KB to 50 KB | Signature = 10 KB to 20 KB | Thumb Impression = 10 KB to 20 KB.'
        ],
        contentHi: [
          'SSC (CGL, CHSL, MTS, GD): फोटो = 20KB से 50KB (200x230 पिक्सल) | हस्ताक्षर = 10KB से 20KB (140x60 पिक्सल)।',
          'UPSC (Civil Services, NDA, CDS): फोटो = 20KB से 300KB (न्यूनतम 350x350 पिक्सल) | हस्ताक्षर = 20KB से 300KB।',
          'UKSSSC / पुलिस भर्ती: फोटो = 20KB से 50KB | हस्ताक्षर = 10KB से 20KB | अंगूठा निशान = 10KB से 20KB।'
        ],
        tipEn: 'Use our AI Passport Photo Maker tool to automatically crop your face, replace background with pure white, and stamp your Name & DOP in 1 click.',
        tipHi: 'हमारे AI पासपोर्ट फोटो मेकर टूल से आप 1-क्लिक में बैकग्राउंड सफेद कर सकते हैं और फोटो पर नाम व आज की तारीख (DOP) जोड़ सकते हैं।'
      }
    ],
    checklist: {
      titleEn: 'Pre-Submission Photo Readiness Checklist',
      titleHi: 'फॉर्म भरने से पहले फोटो-साइन चेकलिस्ट',
      itemsEn: [
        'Both ears clearly visible, eyes open looking directly into camera',
        'No spectacles/glasses glare, no head coverings (unless religious)',
        'Pure crisp white background without drop shadows',
        'Candidate Name & Date of Photo (DOP) printed at bottom strip (if required)',
        'Exact file size between 20KB and 50KB in .JPG / .JPEG format'
      ],
      itemsHi: [
        'दोनों कान साफ दिख रहे हों, आंखें सीधी कैमरे की ओर हों',
        'चश्मे पर रिफ्लेक्शन न हो, टोपी या मास्क न लगा हो',
        'बैकग्राउंड बिल्कुल साफ सफेद हो, चेहरे पर कोई परछाईं न हो',
        'फोटो के नीचे नाम व तारीख (DOP) स्पष्ट लिखी हो',
        'फाइल का साइज 20KB से 50KB के बीच .JPG फॉर्मेट में हो'
      ]
    },
    faqs: [
      {
        qEn: 'Can I wear spectacles / power glasses in passport photo for SSC/Police exam?',
        qHi: 'क्या एसएससी या पुलिस भर्ती फोटो में नजर का चश्मा पहन सकते हैं?',
        aEn: 'As per latest 2024-2026 SSC and UPSC guidelines, candidates are strictly advised to remove glasses while taking passport photos because camera flash reflection on glass lenses conceals eye biometric details, leading to auto-rejection.',
        aHi: 'नए सरकारी नियमों के तहत फोटो खिंचवाते समय चश्मा उतारने की सख्त सलाह दी जाती है, क्योंकि लेंस की चमक से आंखें छिप जाती हैं और पोर्टल फोटो रिजेक्ट कर देता है।'
      }
    ]
  },
  {
    id: 'pvc-smart-id-card-guide',
    slug: 'pvc-smart-id-card-guide',
    titleEn: 'Pro Smart PVC Card Printing Guide: Print ATM-Style Aadhaar, PAN & Ayushman Cards',
    titleHi: 'स्मार्ट पीवीसी कार्ड प्रिंटिंग गाइड: एटीएम जैसा वाटरप्रूफ आधार, पैन व आयुष्मान कार्ड कैसे बनाएं',
    category: 'pvc',
    categoryLabelEn: 'PVC Cards & Printing',
    categoryLabelHi: 'पीवीसी कार्ड व प्रिंटिंग',
    readTime: '6 min read',
    publishedDate: 'February 2026',
    author: 'Print & Hardware Technicians',
    summaryEn: 'Complete technical and practical guide for citizens, photographers, and cyber cafe owners on printing CR80 85.6x54mm waterproof plastic smart cards using inkjet & thermal card printers.',
    summaryHi: 'नागरिकों व साइबर कैफे संचालकों के लिए मानक CR80 85.6x54mm एचडी पीवीसी स्मार्ट कार्ड प्रिंटिंग, ड्रैगन शीट, इंकजेट सेटिंग्स और लैमिनेशन तापमान की पूरी गाइड।',
    tags: ['PVC Card Printer', 'Aadhaar PVC Print', 'CR80 Dimension', 'Cyber Cafe Printing Guide'],
    recommendedToolId: 'pro-id-card-printer',
    recommendedToolName: 'Pro ID Card Printer & Smart PVC Sheet',
    sections: [
      {
        headingEn: '1. Why Paper Laminated Cards Are Outdated',
        headingHi: '1. साधारण लैमिनेशन के मुकाबले पीवीसी कार्ड क्यों बेहतर है?',
        contentEn: [
          '100% Waterproof & Weatherproof: Paper ID cards peel, fade, and get damaged by rain or sweat. HD PVC plastic cards last for years.',
          'Standard ATM Pocket Size (CR80): Exactly 85.60 mm x 53.98 mm with smooth rounded corners, fitting perfectly in wallet card slots.',
          'High-Density Barcode & QR Code Clarity: Prevents scanner failures during biometric airport entry, banking KYC, and hospital check-ins.'
        ],
        contentHi: [
          '100% वाटरप्रूफ और मजबूत: कागज की लैमिनेशन पानी या पसीने से खराब हो जाती है, जबकि पीवीसी कार्ड सालों-साल नए जैसा रहता है।',
          'असली एटीएम कार्ड साइज (CR80): 85.60 x 53.98 मिमी नाप और मुड़े हुए गोल कोने जो वॉलेट में आसानी से आते हैं।',
          'बारकोड व QR कोड की सुपर क्लैरिटी: अस्पताल, बैंक या परीक्षा केंद्र पर स्कैनर तुरंत स्कैन कर लेता है।'
        ]
      },
      {
        headingEn: '2. Professional PVC Printing Process (Inkjet Dragon Sheet Method)',
        headingHi: '2. इंकजेट प्रिंटर से पीवीसी कार्ड बनाने की प्रोफेशनल विधि',
        contentEn: [
          'Step 1: Upload Front & Back sides into our Pro ID Card Printer Tool.',
          'Step 2: Select Card Type (Aadhaar/PAN/Voter) and apply the HD Lamination Contrast Enhancer filter.',
          'Step 3: Download the 4x6 or A4 sheet and print on Printable Inkjet Dragon PVC Overlay Film with "Mirror / Reverse" off and "Epson Matte / Photo Paper" settings.',
          'Step 4: Sandwich the printed films with the middle PVC core sheet and pass through a pouch laminator at 130°C - 140°C.',
          'Step 5: Cut using a standard manual CR80 heavy-duty desktop card punch die for glass-smooth edges.'
        ],
        contentHi: [
          'चरण 1: हमारे "Pro ID Card Printer" टूल में कार्ड के आगे और पीछे का भाग अपलोड करें।',
          'चरण 2: कार्ड का प्रकार चुनें और एचडी शार्पनेस फिल्टर ऑन करें ताकि प्रिंट डल न आए।',
          'चरण 3: तैयार 4x6 या A4 शीट डाउनलोड कर इंकजेट प्रिंटर में "High Quality Photo" मोड पर ड्रैगन पीवीसी फिल्म पर प्रिंट करें।',
          'चरण 4: प्रिंटेड फिल्म को बीच की पीवीसी कोर शीट के साथ रखकर लैमिनेशन मशीन में 130°C - 140°C तापमान पर लैमिनेट करें।',
          'चरण 5: डाई कटर (PVC Card Puncher) से काटें। तुरंत एटीएम जैसा शानदार पीवीसी कार्ड तैयार!'
        ],
        tipEn: 'Need an instant PVC Smart Card in Khatima? Visit Dream Pixel Technology — get your Aadhaar, PAN, or Ayushman card printed on heavy-duty waterproof PVC in just 5 minutes for ₹50!',
        tipHi: 'खटीमा में तुरंत पीवीसी कार्ड बनवाना चाहते हैं? ड्रीम पिक्सल टेक्नोलॉजी पर आएं — मात्र 5 मिनट और ₹50 में अपना वाटरप्रूफ स्मार्ट कार्ड प्राप्त करें!'
      }
    ],
    checklist: {
      titleEn: 'Card Readiness & Verification Checklist',
      titleHi: 'कार्ड प्रिंटिंग वेरिफिकेशन चेकलिस्ट',
      itemsEn: [
        'Aadhaar / PAN QR code is sharp without ink bleeding',
        'Candidate photograph contrast is boosted by 10-15% (compensates for lamination glare)',
        'Card edges adhere to 85.6mm x 53.98mm with 3.18mm corner radius',
        'Both Front and Back sides are correctly aligned in reading orientation'
      ],
      itemsHi: [
        'आधार या पैन का QR कोड बिल्कुल साफ हो, इंक फैले नहीं',
        'फोटो की ब्राइटनेस 10-15% बढ़ाएं ताकि लैमिनेशन के बाद चेहरा डल न दिखे',
        'कार्ड की कटिंग असली 85.6 x 54 मिमी नाप में हो',
        'आगे व पीछे दोनों साइड्स सीधी और सही दिशा में जुड़ी हों'
      ]
    },
    faqs: [
      {
        qEn: 'Can I print Ayushman Golden Card and ABHA Card on PVC?',
        qHi: 'क्या आयुष्मान भारत गोल्डन कार्ड और आभा हेल्थ कार्ड पीवीसी पर बन सकता है?',
        aEn: 'Yes! Having a physical waterproof PVC Ayushman Card is heavily recommended during hospital emergencies so doctors can scan the beneficiary QR code instantly without network delay.',
        aHi: 'जी हाँ! आयुष्मान कार्ड का पीवीसी कार्ड अस्पताल में इमरजेंसी के समय तुरंत इलाज शुरू कराने के लिए बहुत उपयोगी होता है।'
      }
    ]
  },
  {
    id: 'universal-file-converter-tips',
    slug: 'universal-file-converter-tips',
    titleEn: 'Digital Mastery: How to Convert, Compress & Organize Documents on Mobile & PC',
    titleHi: 'डिजिटल टिप्स: मोबाइल व कंप्यूटर पर फाइलों को कन्वर्ट, कंप्रेस व मैनेज करने के आसान तरीके',
    category: 'tools',
    categoryLabelEn: 'PDF & Tech Tutorials',
    categoryLabelHi: 'पीडीएफ व डिजिटल टिप्स',
    readTime: '4 min read',
    publishedDate: 'February 2026',
    author: 'Tech Productivity Desk',
    summaryEn: 'How to convert WEBP to JPG, extract high-resolution image pages from large PDFs, merge marksheets for scholarships, and compress files below portal upload limits without software installation.',
    summaryHi: 'WEBP इमेज को JPG में बदलना, बड़ी पीडीएफ से पन्ने अलग करना, मार्कशीट को एक फाइल में जोड़ना और बिना सॉफ्टवेयर के फाइल साइज कम करने की आसान गाइड।',
    tags: ['File Converter', 'PDF to JPG', 'Compress Documents', 'Tech Tips'],
    recommendedToolId: 'pro-file-converter',
    recommendedToolName: 'Pro Universal File Converter',
    sections: [
      {
        headingEn: '1. Overcoming Common Government Portal File Errors',
        headingHi: '1. सरकारी वेबसाइटों पर फाइल अपलोड एरर और उनका समाधान',
        contentEn: [
          'Error: "Invalid File Type / Only JPG Allowed": Occurs when images are in modern .WEBP or .HEIC formats. Solution: Use our Pro File Converter to convert to standard JPG in 1 click.',
          'Error: "File Size Exceeds 200KB": Use our Image Compressor or PDF Splitter to optimize document weight while keeping text ultra-sharp.',
          'Error: "Please attach all marksheets in single document": Use our Merge Multiple PDFs tool to combine 10th, 12th, and Degree certificates into a single sequence.'
        ],
        contentHi: [
          'एरर: "Invalid File Format": जब फोटो WEBP या HEIC फॉर्मेट में होती है। समाधान: हमारे "Pro File Converter" से 1-क्लिक में JPG बनाएं।',
          'एरर: "File Size Exceeds 200KB": हमारे "Image Compressor" टूल से साइज 100KB-200KB में फिक्स करें।',
          'एरर: "सभी दस्तावेज एक फाइल में अपलोड करें": हमारे "Merge PDF" टूल से 10वीं, 12वीं और आधार को एक पीडीएफ में जोड़ें।'
        ]
      }
    ],
    faqs: [
      {
        qEn: 'Are my confidential documents uploaded to any server when using Dream Pixel tools?',
        qHi: 'क्या ड्रीम पिक्सल टूल्स इस्तेमाल करते समय मेरी फाइल किसी सर्वर पर जाती है?',
        aEn: 'Never! All tools (PDF merger, photo resizer, file converter, scanner) run 100% locally in your browser memory via WebAssembly and HTML5 Canvas. Your privacy is mathematically guaranteed.',
        aHi: 'कभी नहीं! हमारे सभी टूल्स आपके फोन/कंप्यूटर के ब्राउज़र में ही काम करते हैं। कोई भी फाइल इंटरनेट पर किसी सर्वर पर अपलोड नहीं होती।'
      }
    ]
  },
  {
    id: 'aadhaar-pan-kyc-guide',
    slug: 'aadhaar-pan-kyc-guide',
    titleEn: 'Aadhaar, PAN & PM Schemes Handbook: Mobile Linking, Biometrics & eKYC Guide',
    titleHi: 'आधार, पैन व सरकारी योजना हैंडबुक: मोबाइल लिंकिंग, बायोमेट्रिक अपडेट व ई-केवाईसी गाइड',
    category: 'identity',
    categoryLabelEn: 'Aadhaar, PAN & Schemes',
    categoryLabelHi: 'आधार, पैन व सरकारी योजनाएं',
    readTime: '5 min read',
    publishedDate: 'January 2026',
    author: 'Citizen Service Helpdesk',
    summaryEn: 'How to check Aadhaar mobile number link, link PAN with Aadhaar, complete PM Kisan 17th/18th installment eKYC, and resolve biometric fingerprint mismatch.',
    summaryHi: 'आधार में मोबाइल नंबर लिंक स्टेटस कैसे चेक करें, पैन-आधार लिंक, पीएम किसान सम्मान निधि ई-केवाईसी और फिंगरप्रिंट न आने पर बायोमेट्रिक अपडेट की संपूर्ण जानकारी।',
    tags: ['Aadhaar Update', 'PAN Aadhaar Link', 'PM Kisan KYC', 'Ayushman Golden Card'],
    recommendedToolId: 'qr-generator',
    recommendedToolName: 'Instant UPI & URL QR Code Generator',
    sections: [
      {
        headingEn: '1. Essential Aadhaar & PAN Checklist for 2026',
        headingHi: '1. आधार व पैन कार्ड हेतु जरूरी काम',
        contentEn: [
          'Aadhaar Mobile Link: Required for online login on eDistrict, SSC, UPSC, EPFO PF withdrawal, and Income Tax filing.',
          'Mandatory 10-Year Document Update: UIDAI mandates updating Proof of Identity (POI) and Proof of Address (POA) for Aadhaar cards issued more than 10 years ago.',
          'PM Kisan Samman Nidhi eKYC: Face authentication or biometric thumb verification is mandatory for receiving quarterly ₹2,000 farmer installments.'
        ],
        contentHi: [
          'आधार में मोबाइल लिंक: ई-डिस्ट्रिक्ट, एसएससी, पीएफ निकासी व इनकम टैक्स हेतु मोबाइल लिंक अनिवार्य है।',
          '10 साल पुराने आधार का डॉक्यूमेंट अपडेट: यदि आपका आधार 10 साल पहले बना था, तो पहचान व पते का प्रमाण अपडेट कराना आवश्यक है।',
          'पीएम किसान ई-केवाईसी: ₹2,000 की किस्त पाने के लिए बायोमेट्रिक या फेस ऑथेंटिकेशन ई-केवाईसी अनिवार्य है।'
        ]
      }
    ],
    faqs: [
      {
        qEn: 'Can I link mobile number in Aadhaar online without visiting an Aadhaar center?',
        qHi: 'क्या बिना सेंटर जाए घर बैठे आधार में मोबाइल नंबर लिंक हो सकता है?',
        aEn: 'Mobile number linking requires biometric verification (fingerprint or iris scan) at an authorized Aadhaar Enrolment Center or via India Post Payments Bank (IPPB) door-step service.',
        aHi: 'मोबाइल नंबर लिंक करने के लिए बायोमेट्रिक फिंगरप्रिंट जरूरी होता है, इसलिए अधिकृत आधार केंद्र या डाकघर में जाना होता है।'
      }
    ]
  }
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find(g => g.slug === slug || g.id === slug);
}
