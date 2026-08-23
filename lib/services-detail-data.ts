export interface ServiceArticleFAQ {
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export interface ServiceArticleStep {
  stepNumber: number;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

export interface ServiceDetailArticle {
  slug: string;
  serviceId: string;
  titleEn: string;
  titleHi: string;
  category: 'govt' | 'digital' | 'printing' | 'business';
  categoryLabelEn: string;
  categoryLabelHi: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  bannerBadgeEn: string;
  bannerBadgeHi: string;
  publishedDate: string;
  readingTimeMinutes: number;
  author: string;
  officialPortalUrl?: string;
  officialPortalName?: string;
  estimatedTimeEn: string;
  estimatedTimeHi: string;
  feeStructureEn: string;
  feeStructureHi: string;
  heroExcerptEn: string;
  heroExcerptHi: string;
  
  // Blog / Article Body Sections
  whatIsItEn: string;
  whatIsItHi: string;
  importanceEn: string[];
  importanceHi: string[];
  
  // Step-by-Step Guide
  processSteps: ServiceArticleStep[];
  
  // Required Documents & Rules
  requiredDocuments: {
    nameEn: string;
    nameHi: string;
    requirementEn: string;
    requirementHi: string;
    mandatory: boolean;
  }[];

  // Specific Tips for Citizens
  expertTipsEn: string[];
  expertTipsHi: string[];

  // Related Tools in our 33+ tools hub
  relatedToolIds: string[];

  // FAQs for Schema & UI
  faqs: ServiceArticleFAQ[];
}

export const SERVICE_ARTICLES: Record<string, ServiceDetailArticle> = {
  'pan-card': {
    slug: 'pan-card',
    serviceId: 'pan-card',
    titleEn: 'Complete Guide to New PAN Card Application & Correction Online',
    titleHi: 'नया पैन कार्ड व करेक्शन ऑनलाइन आवेदन: सम्पूर्ण जानकारी व नियम',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Apply New PAN Card & Correction Online in Khatima | Dream Pixel Technology',
    seoDescription: 'Complete step-by-step guide to applying for a new NSDL/UTI PAN card, instant e-PAN generation, name, DOB and father name correction with doorstep service in Khatima.',
    keywords: ['PAN Card Khatima', 'New PAN card online', 'PAN card correction', 'Instant e-PAN', 'NSDL UTI PAN', 'Aadhaar PAN link', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'NSDL & UTI Authorized Center',
    bannerBadgeHi: 'अधिकृत पैन कार्ड सेवा केंद्र',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 5,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://www.onlineservices.nsdl.com/',
    officialPortalName: 'Income Tax Department (NSDL / Protean eGov)',
    estimatedTimeEn: 'Instant e-PAN (3-5 Hours) | Physical Card (4-7 Days)',
    estimatedTimeHi: 'त्वरित ई-पैन (3-5 घंटे) | ओरिजिनल प्लास्टिक कार्ड (4-7 दिन)',
    feeStructureEn: 'Nominal Govt Portal Fee + Cafe Assistance Charge',
    feeStructureHi: 'सरकारी पोर्टल शुल्क + उचित सेवा शुल्क',
    heroExcerptEn: 'Get your permanent 10-digit alphanumeric PAN card generated swiftly for banking, income tax filing, salary accounts, and property purchase.',
    heroExcerptHi: 'बैंक खाता, सैलरी, लोन व आयकर हेतु नया पैन कार्ड बनवाएं या पुराने पैन कार्ड में नाम, जन्मतिथि व फोटो मात्र कुछ दिनों में सही करवाएं।',
    
    whatIsItEn: 'A Permanent Account Number (PAN) is a unique 10-character alphanumeric identifier issued by the Indian Income Tax Department. It is mandatory for opening bank accounts, receiving taxable salary, financial transactions exceeding ₹50,000, purchasing vehicles or real estate, and filing income tax returns (ITR).',
    whatIsItHi: 'पैन कार्ड (Permanent Account Number) भारत के आयकर विभाग द्वारा जारी किया जाने वाला 10 अंकों का एक विशिष्ट पहचान पत्र है। यह बैंक खाता खोलने, ₹50,000 से अधिक के वित्तीय लेनदेन, वाहन/जमीन की खरीद-बिक्री तथा इनकम टैक्स रिटर्न भरने के लिए अत्यंत अनिवार्य है।',
    
    importanceEn: [
      'Mandatory for opening saving/current bank accounts and demat accounts',
      'Required for filing annual Income Tax Returns (ITR)',
      'Essential identity and age proof across all government and private institutions',
      'Avoids higher TDS deductions on interest and professional payments'
    ],
    importanceHi: [
      'सभी सरकारी व प्राइवेट बैंकों में खाता खोलने हेतु अनिवार्य',
      'सालाना इनकम टैक्स रिटर्न भरने के लिए जरूरी',
      'पहचान व जन्मतिथि के आधिकारिक प्रमाण के रूप में मान्य',
      'टीडीएस (TDS) कटौती से बचने के लिए जरूरी'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Document Verification & Details Matching',
        titleHi: 'दस्तावेज सत्यापन एवं विवरण मिलान',
        descriptionEn: 'We verify your Aadhaar card details (Name, DOB, Gender, Father Name) to ensure 100% exact match before submission.',
        descriptionHi: 'हम आपके आधार कार्ड से नाम, जन्मतिथि और पिता के नाम का अक्षरशः मिलान करते हैं ताकि कोई त्रुटि न हो।'
      },
      {
        stepNumber: 2,
        titleEn: 'Online Form 49A Filing & Photo Upload',
        titleHi: 'ऑनलाइन फॉर्म 49A भरना व फोटो अपलोड',
        descriptionEn: 'Form 49A (or Form 49CR for correction) is filled on the authorized NSDL portal with digital signature & 300 DPI passport photos.',
        descriptionHi: 'सरकारी पोर्टल पर सही फॉर्म भरकर डिजिटल हस्ताक्षर और उचित साइज की फोटो अपलोड की जाती है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Biometric / Aadhaar OTP e-Sign Authentication',
        titleHi: 'आधार ओटीपी अथवा बायोमेट्रिक ई-साइन',
        descriptionEn: 'Instant paperless e-Sign is completed via Aadhaar OTP, eliminating the need to physically post paper documents.',
        descriptionHi: 'आधार ओटीपी द्वारा तुरंत पेपरलेस सत्यापन किया जाता है, जिससे भौतिक दस्तावेज भेजने की जरूरत नहीं पड़ती।'
      },
      {
        stepNumber: 4,
        titleEn: 'Instant e-PAN Download & Physical Card Delivery',
        titleHi: 'ई-पैन डाउनलोड एवं स्पीड पोस्ट डिलीवरी',
        descriptionEn: 'Digitally signed e-PAN is delivered to your email/WhatsApp in 3-5 hours. Original laminated plastic card arrives at your doorstep via India Post in 4-7 days.',
        descriptionHi: 'कुछ ही घंटों में ई-पैन आपके व्हाट्सएप पर उपलब्ध हो जाता है और ओरिजिनल कार्ड डाक द्वारा आपके घर पहुंच जाता है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Aadhaar Card with Linked Active Mobile Number',
        nameHi: 'आधार कार्ड (मोबाइल नंबर लिंक सहित)',
        requirementEn: 'Clear copy showing full date of birth (DD/MM/YYYY)',
        requirementHi: 'साफ प्रति जिसमें पूरी जन्मतिथि अंकित हो',
        mandatory: true
      },
      {
        nameEn: 'Two Recent Passport Size Color Photographs',
        nameHi: '2 पासपोर्ट साइज नवीनतम रंगीन फोटो',
        requirementEn: 'White background, 3.5cm x 2.5cm size, 20-50KB JPG',
        requirementHi: 'सफेद बैकग्राउंड, साफ चेहरा',
        mandatory: true
      },
      {
        nameEn: 'Applicant Signature Proof',
        nameHi: 'आवेदक के हस्ताक्षर / अंगूठे का निशान',
        requirementEn: 'Dark blue or black ink on clean white paper',
        requirementHi: 'साफ सफेद कागज पर नीली या काली स्याही से हस्ताक्षर',
        mandatory: true
      },
      {
        nameEn: 'Old PAN Card Copy (Only for Correction/Lost PAN)',
        nameHi: 'पुराने पैन कार्ड की कॉपी (केवल संशोधन/खो जाने पर)',
        requirementEn: 'Previous PAN number or allotment letter',
        requirementHi: 'पुराना पैन नंबर या आवंटन पत्र',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'Ensure your mobile number is linked with Aadhaar for instant OTP verification.',
      'For correction in Father name or Date of Birth, 10th marksheet or birth certificate is the strongest supporting proof.',
      'You can also compress and resize your photos using our free "Govt Job Photo & Signature Resizer" in the tools section.'
    ],
    expertTipsHi: [
      'त्वरित आवेदन हेतु सुनिश्चित करें कि आपके आधार में मोबाइल नंबर जुड़ा हुआ हो।',
      'पिता के नाम या जन्मतिथि सुधार के लिए 10वीं की मार्कशीट या जन्म प्रमाण पत्र सबसे सटीक दस्तावेज है।',
      'आप हमारे ऑनलाइन "फोटो व सिग्नेचर रीसाइजर" टूल का मुफ्त उपयोग करके साइज 20KB से 50KB बना सकते हैं।'
    ],

    relatedToolIds: ['compress-pdf', 'scan-to-pdf', 'merge-pdf', 'sign-pdf'],

    faqs: [
      {
        questionEn: 'How much time does it take to get a new PAN card in Khatima?',
        questionHi: 'नया पैन कार्ड बनने में कितना समय लगता है?',
        answerEn: 'The digital e-PAN is generated within 3 to 24 hours and sent directly on your WhatsApp/Email. The physical plastic PAN card is delivered by India Post Speed Post in 4 to 7 working days.',
        answerHi: 'डिजिटल ई-पैन मात्र 3 से 24 घंटे में आपके व्हाट्सएप पर आ जाता है, जबकि ओरिजिनल प्लास्टिक कार्ड स्पीड पोस्ट द्वारा 4 से 7 दिनों में घर पहुंच जाता है।'
      },
      {
        questionEn: 'Can I apply for PAN Card without visiting the cyber cafe?',
        questionHi: 'क्या मैं बिना दुकान आए घर बैठे पैन कार्ड बनवा सकता हूँ?',
        answerEn: 'Yes! You can simply send your Aadhaar photo and signature on our WhatsApp (7830842056 / 9412901832). We will complete the entire application online, share the acknowledgement receipt, and deliver the card to you.',
        answerHi: 'हाँ! आप घर बैठे हमारे व्हाट्सएप नंबर 7830842056 पर दस्तावेज भेजकर आवेदन करवा सकते हैं। हम पूरी रसीद और ई-पैन आपको ऑनलाइन भेज देंगे।'
      },
      {
        questionEn: 'Is Aadhaar-PAN linking mandatory?',
        questionHi: 'क्या आधार से पैन कार्ड लिंक करना जरूरी है?',
        answerEn: 'Yes, as per Income Tax Department guidelines, linking Aadhaar with PAN is mandatory. Failure to link may lead to PAN inoperability and banking disruptions. We also provide instant Aadhaar-PAN status check and linking services.',
        answerHi: 'हाँ, आयकर विभाग के नियम अनुसार पैन को आधार से लिंक करना अनिवार्य है। हम स्टेटस चेक और लिंकिंग सेवा भी प्रदान करते हैं।'
      }
    ]
  },

  'aadhaar-services': {
    slug: 'aadhaar-services',
    serviceId: 'aadhaar-services',
    titleEn: 'Aadhaar PVC Card Print, Address Update & Document Re-validation',
    titleHi: 'आधार कार्ड पीवीसी प्लास्टिक प्रिंट, पता संशोधन व दस्तावेज अपडेट',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Original PVC Aadhaar Card Printing & Address Update Khatima',
    seoDescription: 'Get official weather-proof PVC plastic Aadhaar card printed with QR code, hologram and microtext. Address correction, document update & mobile verification assistance in Khatima.',
    keywords: ['Aadhaar PVC card Khatima', 'Aadhaar print', 'Aadhaar address change', 'UIDAI document update', 'Aadhaar mobile link check', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'UIDAI Compliant PVC Print',
    bannerBadgeHi: 'ओरिजिनल पीवीसी कार्ड प्रिंटिंग',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 4,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://myaadhaar.uidai.gov.in/',
    officialPortalName: 'UIDAI myAadhaar Portal',
    estimatedTimeEn: '5-10 Minutes (Instant Print) | 3-5 Days (UIDAI Speed Post)',
    estimatedTimeHi: '5-10 मिनट (तत्काल लेमिनेटेड प्रिंट) | 3-5 दिन (आधिकारिक यूआईडीएआई कार्ड)',
    feeStructureEn: 'Nominal Printing & Assistance Charges',
    feeStructureHi: 'उचित प्रिंटिंग एवं सेवा शुल्क',
    heroExcerptEn: 'High-definition waterproof PVC plastic Aadhaar card with hologram, guilloche pattern, and tamper-proof QR code for lifetime durability.',
    heroExcerptHi: 'फटने और भीगने से सुरक्षित, एटीएम कार्ड जैसे मजबूत ओरिजिनल पीवीसी आधार कार्ड की तुरंत प्रिंटिंग व पता सुधार सुविधा।',
    
    whatIsItEn: 'Aadhaar is a 12-digit individual identification number issued by UIDAI on behalf of the Government of India. The original PVC Aadhaar Card is an ATM-sized durable plastic card containing security features such as a holographic logo, ghost image, microtext, and a scannable encrypted QR code.',
    whatIsItHi: 'आधार भारत सरकार की ओर से यूआईडीएआई द्वारा जारी 12 अंकों का विशिष्ट पहचान पत्र है। पीवीसी आधार कार्ड वाटरप्रूफ, मजबूत और जेब में रखने योग्य सुरक्षित प्लास्टिक कार्ड होता है जिसमें क्यूआर कोड और होलोग्राम जैसी अत्याधुनिक सुरक्षा विशेषताएं होती हैं।',

    importanceEn: [
      '100% waterproof, tear-proof, and fits easily into your wallet like an ATM card',
      'Mandatory document update required every 10 years by UIDAI',
      'Instant verification via secure encrypted offline QR code at airports, banks, and hotels',
      'Official proof of identity and residence everywhere in India'
    ],
    importanceHi: [
      '100% वाटरप्रूफ, फटने से सुरक्षित और पर्स में रखने में बेहद आसान',
      'यूआईडीएआई द्वारा 10 वर्ष पुराने आधार कार्ड्स में दस्तावेज अपडेट जरूरी',
      'बैंक, एयरपोर्ट व होटलों में क्यूआर कोड द्वारा तुरंत वेरिफिकेशन',
      'पूरे भारत में मान्य सबसे प्रमुख नागरिक पहचान पत्र'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Authentication via Aadhaar / Enrollment Number',
        titleHi: 'आधार नंबर अथवा नामांकन पर्ची द्वारा लॉगिन',
        descriptionEn: 'We verify your 12-digit Aadhaar number or 28-digit Enrollment ID with secure OTP authentication.',
        descriptionHi: 'आधार नंबर व रजिस्टर्ड मोबाइल पर प्राप्त ओटीपी द्वारा सुरक्षित सत्यापन किया जाता है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Online Update / Document Upload (POI & POA)',
        titleHi: 'दस्तावेज अपलोड व पता संशोधन (यदि आवश्यक हो)',
        descriptionEn: 'If address update or 10-year document re-validation is needed, we upload supporting Voter ID, Ration Card, or Domicile proof.',
        descriptionHi: 'पता बदलने या पहचान/निवास प्रमाण पत्र अपडेट करने हेतु वैध दस्तावेज पोर्टल पर अपलोड किए जाते हैं।'
      },
      {
        stepNumber: 3,
        titleEn: 'Thermal PVC Card Printing & High-Gloss Finish',
        titleHi: 'थर्मल पीवीसी कार्ड प्रिंटिंग व फिनिशिंग',
        descriptionEn: 'High-DPI thermal sublimation printer prints your original color photo, sharp fonts, and clear QR code on thick 30-mil PVC plastic.',
        descriptionHi: 'आधुनिक हाई-क्वालिटी प्रिंटर द्वारा ओरिजिनल फोटो व स्पष्ट अक्षरों के साथ मजबूत पीवीसी कार्ड तैयार किया जाता है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Aadhaar Number or 28-digit Enrollment Slip',
        nameHi: '12 अंकों का आधार नंबर या 28 अंकों की नामांकन पर्ची',
        requirementEn: 'Must be linked with your active phone for OTP',
        requirementHi: 'ओटीपी प्राप्त करने हेतु चालू मोबाइल नंबर जरूरी',
        mandatory: true
      },
      {
        nameEn: 'Proof of Address (For Address Change Only)',
        nameHi: 'निवास प्रमाण पत्र (केवल पता बदलने पर)',
        requirementEn: 'Voter ID, Electricity Bill, Ration card, or Domicile',
        requirementHi: 'वोटर कार्ड, बिजली बिल, राशन कार्ड या निवास प्रमाण पत्र',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'UIDAI recommends updating your Proof of Identity (POI) and Proof of Address (POA) every 10 years to prevent subsidy blockage.',
      'Always keep your mobile number updated in Aadhaar to access 50+ government online portals easily.'
    ],
    expertTipsHi: [
      'सरकारी योजनाओं का निर्बाध लाभ लेने के लिए यदि आधार 10 साल पुराना है तो दस्तावेज अपडेट अवश्य करवाएं।',
      'अपने आधार में चालू मोबाइल नंबर हमेशा अपडेट रखें जिससे सभी ऑनलाइन सेवाओं का लाभ घर बैठे मिल सके।'
    ],

    relatedToolIds: ['scan-to-pdf', 'jpg-to-pdf', 'compress-pdf', 'redact-pdf'],

    faqs: [
      {
        questionEn: 'Is PVC Aadhaar Card issued by Cyber Cafe legally valid?',
        questionHi: 'क्या पीवीसी आधार कार्ड सभी सरकारी कार्यों में मान्य है?',
        answerEn: 'Yes! Whether printed via high-resolution digital print with secure QR code or ordered directly from the UIDAI portal, PVC Aadhaar is 100% legally recognized by all banks, airports, and government offices across India.',
        answerHi: 'हाँ! पीवीसी आधार कार्ड पर आधिकारिक क्यूआर कोड और विवरण होने के कारण यह बैंक, एयरपोर्ट, सरकारी कार्यालयों तथा सभी जगह 100% मान्य है।'
      },
      {
        questionEn: 'How can I change my address on Aadhaar?',
        questionHi: 'आधार कार्ड में पता कैसे बदलवाया जा सकता है?',
        answerEn: 'You need a valid supporting address proof (like Voter ID, Ration Card, Domicile, or Bank Passbook). We submit the online update request on UIDAI portal with OTP validation, and the updated card is generated within 2-5 days.',
        answerHi: 'इसके लिए आपको निवास प्रमाण (वोटर कार्ड, राशन कार्ड, मूल निवास या बिजली बिल) की जरूरत होती है। हम ऑनलाइन फॉर्म भरते हैं और 2-5 दिनों में नया पता अपडेट हो जाता है।'
      }
    ]
  },

  'income-certificate': {
    slug: 'income-certificate',
    serviceId: 'income-certificate',
    titleEn: 'Uttarakhand Income Certificate (आय प्रमाण पत्र) Online Application Guide',
    titleHi: 'उत्तराखंड आय प्रमाण पत्र ऑनलाइन आवेदन: पात्रता, दस्तावेज व प्रक्रिया',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Apply Income Certificate Online Khatima Uttarakhand | eDistrict Service',
    seoDescription: 'Apply online for verified Income Certificate (Aay Praman Patra) in Khatima, Udham Singh Nagar, Uttarakhand via eDistrict portal. Get fast verification and digital certificate.',
    keywords: ['Income certificate Khatima', 'Aay praman patra Uttarakhand', 'eDistrict Uttarakhand', 'Scholarship income certificate', 'Tahsildar income cert', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'eDistrict Uttarakhand Portal',
    bannerBadgeHi: 'उत्तराखंड ई-डिस्ट्रिक्ट अधिकृत सेवा',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 5,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://edistrict.uk.gov.in/',
    officialPortalName: 'e-District Uttarakhand Portal (Apuni Sarkar)',
    estimatedTimeEn: '3 - 7 Working Days (Urgent Option Available)',
    estimatedTimeHi: '3 - 7 कार्य दिवस (तत्काल सहायता उपलब्ध)',
    feeStructureEn: 'Govt Portal Fee + Nominal Application Charge',
    feeStructureHi: 'ई-डिस्ट्रिक्ट सरकारी शुल्क + मामूली सेवा शुल्क',
    heroExcerptEn: 'Get your official digital income certificate verified by Patwari/Lekhpal and issued by the Tehsildar for scholarship, admission, fee concession, and government schemes.',
    heroExcerptHi: 'छात्रवृत्ति, कॉलेज एडमिशन, राशन कार्ड और सरकारी योजनाओं के लाभ हेतु तहसीलदार द्वारा जारी प्रमाणित डिजिटल आय प्रमाण पत्र प्राप्त करें।',

    whatIsItEn: 'An Income Certificate (आय प्रमाण पत्र) is an official revenue document issued by the Revenue Department / Tehsildar stating the annual income of an individual or their household from all sources (agriculture, business, salary, pension, or labor). In Uttarakhand, it is issued electronically via the eDistrict (Apuni Sarkar) portal with a digital signature and QR verification.',
    whatIsItHi: 'आय प्रमाण पत्र राजस्व विभाग (तहसीलदार/उपजिलाधिकारी) द्वारा जारी किया जाने वाला एक आधिकारिक दस्तावेज है, जो किसी व्यक्ति या उसके परिवार की सभी स्रोतों से होने वाली वार्षिक आय को प्रमाणित करता है। यह छात्रवृत्ति, फीस माफी और सरकारी योजनाओं के लिए आवश्यक है।',

    importanceEn: [
      'Essential for state and national scholarships (NSP, Post-Matric, Pre-Matric)',
      'Required for school/college admissions, fee waivers, and hostel subsidies',
      'Mandatory for applying for EWS (Economically Weaker Section) certificates and quotas',
      'Needed for pension schemes, Ration card BPL/AAY eligibility, and subsidized loans'
    ],
    importanceHi: [
      'एनएसपी व उत्तराखंड छात्रवृत्ति फॉर्म भरने हेतु अत्यंत आवश्यक',
      'स्कूल-कॉलेज में फीस रियायत और हॉस्टल सब्सिडी पाने हेतु जरूरी',
      'ईडब्ल्यूएस (EWS) आरक्षण प्रमाण पत्र बनवाने के लिए अनिवार्य',
      'वृद्धावस्था/विधवा पेंशन व राशन कार्ड श्रेणी तय करने के लिए आवश्यक'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Preparation of Self-Declaration / Affidavit',
        titleHi: 'स्वप्रमाणित घोषणा पत्र / शपथ पत्र तैयार करना',
        descriptionEn: 'We draft and verify the income self-declaration form stating total family members, annual income source, and village/ward details.',
        descriptionHi: 'परिवार के सभी सदस्यों की कुल वार्षिक आय और आय के स्रोत का स्वप्रमाणित घोषणा पत्र तैयार किया जाता है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Online Application on eDistrict / Apuni Sarkar Portal',
        titleHi: 'ई-डिस्ट्रिक्ट पोर्टल पर ऑनलाइन आवेदन',
        descriptionEn: 'Your application is registered on eDistrict UK portal with applicant photo, Aadhaar, Parivar register nakal, and electricity/salary bill.',
        descriptionHi: 'आवेदक की फोटो, आधार, परिवार रजिस्टर नकल और अन्य दस्तावेज ऑनलाइन पोर्टल पर अपलोड किए जाते हैं।'
      },
      {
        stepNumber: 3,
        titleEn: 'Patwari / Lekhpal & Tehsildar Digital Verification',
        titleHi: 'पटवारी/लेखपाल रिपोर्ट व तहसीलदार डिजिटल सत्यापन',
        descriptionEn: 'The local Patwari/Lekhpal verifies the income declaration and submits report to the Tehsildar for digital signature approval.',
        descriptionHi: 'क्षेत्रीय पटवारी/लेखपाल द्वारा जांच रिपोर्ट लगाई जाती है और तहसीलदार द्वारा डिजिटल हस्ताक्षर किए जाते हैं।'
      },
      {
        stepNumber: 4,
        titleEn: 'Download Digitally Signed QR-Coded Certificate',
        titleHi: 'डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड व प्रिंट',
        descriptionEn: 'Once approved, we print the color certificate on bond paper with verifiable QR code and send high-res PDF to your WhatsApp.',
        descriptionHi: 'स्वीकृति के बाद क्यूआर कोड युक्त ओरिजिनल प्रमाण पत्र बॉन्ड पेपर पर प्रिंट कर आपको सौंप दिया जाता है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Aadhaar Card of Applicant / Family Head',
        nameHi: 'आवेदक व परिवार के मुखिया का आधार कार्ड',
        requirementEn: 'Clear copy with correct date of birth',
        requirementHi: 'साफ प्रतिलिपि',
        mandatory: true
      },
      {
        nameEn: 'Parivar Register Nakal (Family Register Copy)',
        nameHi: 'परिवार रजिस्टर की नकल',
        requirementEn: 'Recent copy showing family members list',
        requirementHi: 'हाल ही में जारी परिवार रजिस्टर की प्रति',
        mandatory: true
      },
      {
        nameEn: 'Income Self-Declaration / Salary Slip / Affidavit',
        nameHi: 'स्वप्रमाणित आय घोषणा पत्र या सैलरी स्लिप',
        requirementEn: 'Signed statement stating annual family income',
        requirementHi: 'परिवार की वार्षिक आय का विवरण',
        mandatory: true
      },
      {
        nameEn: 'Recent Passport Size Color Photo',
        nameHi: 'पासपोर्ट साइज रंगीन फोटो',
        requirementEn: 'Clear front face on light background',
        requirementHi: 'नवीनतम फोटो',
        mandatory: true
      },
      {
        nameEn: 'Electricity Bill or Ration Card (Optional Support)',
        nameHi: 'बिजली का बिल या राशन कार्ड (वैकल्पिक)',
        requirementEn: 'Latest utility bill of residence',
        requirementHi: 'नवीनतम बिजली बिल',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'In Uttarakhand, an income certificate is generally valid for 6 months to 1 year from the date of issue.',
      'Make sure the family head name and spelling in your Parivar Register match with your Aadhaar Card exactly to avoid rejection.',
      'You can extract or merge your Parivar Register and Aadhaar into a single PDF using our free online tools.'
    ],
    expertTipsHi: [
      'उत्तराखंड में आय प्रमाण पत्र सामान्यतः जारी होने की तिथि से 6 माह से 1 वर्ष तक मान्य होता है।',
      'सुनिश्चित करें कि आपके आधार और परिवार रजिस्टर में पिता/मुखिया का नाम एक समान हो ताकि आवेदन निरस्त न हो।',
      'आप हमारे ऑनलाइन टूल्स द्वारा अपने दस्तावेजों की पीडीएफ आसानी से बना और कंप्रेस कर सकते हैं।'
    ],

    relatedToolIds: ['merge-pdf', 'compress-pdf', 'scan-to-pdf', 'jpg-to-pdf'],

    faqs: [
      {
        questionEn: 'How can I check the status of my income certificate application?',
        questionHi: 'आय प्रमाण पत्र का स्टेटस कैसे चेक करें?',
        answerEn: 'We provide you an official Application Number (e.g. UKED-XXXX). You can track it online on the eDistrict UK portal or simply WhatsApp us the application number, and we will share the live status.',
        answerHi: 'आवेदन के बाद हम आपको आवेदन संख्या (UKED-XXXX) की रसीद देते हैं। आप इसे ऑनलाइन ट्रैक कर सकते हैं या हमारे व्हाट्सएप पर स्टेटस पूछ सकते हैं।'
      },
      {
        questionEn: 'Can students apply under their own name for scholarship?',
        questionHi: 'क्या छात्र अपने नाम से छात्रवृत्ति हेतु आय प्रमाण पत्र बनवा सकते हैं?',
        answerEn: 'Yes! In the student application, the applicant is the student, and the certificate specifies the income earned by the father/mother or household guardian.',
        answerHi: 'हाँ! छात्र के नाम से आवेदन होता है जिसमें परिवार के संरक्षक/पिता की वार्षिक आय का उल्लेख रहता है।'
      }
    ]
  },

  'domicile-certificate': {
    slug: 'domicile-certificate',
    serviceId: 'domicile-certificate',
    titleEn: 'Uttarakhand Domicile & Permanent Residence Certificate (मूल/स्थाई निवास प्रमाण पत्र)',
    titleHi: 'उत्तराखंड स्थाई / मूल निवास प्रमाण पत्र ऑनलाइन आवेदन गाइड',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Apply Domicile Sthai Niwas Certificate Online Khatima Uttarakhand',
    seoDescription: 'Complete guide and online application for Uttarakhand Domicile / Permanent Residence Certificate (Sthai Niwas) in Khatima with required documents, patwari report & Tehsildar approval.',
    keywords: ['Domicile certificate Khatima', 'Sthai Niwas Praman Patra', 'Mool Niwas Uttarakhand', 'Uttarakhand residence proof', 'eDistrict Sthai Niwas', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'Permanent Residence Proof',
    bannerBadgeHi: 'आधिकारिक स्थाई निवास प्रमाण पत्र',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 5,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://edistrict.uk.gov.in/',
    officialPortalName: 'eDistrict Uttarakhand (Apuni Sarkar)',
    estimatedTimeEn: '5 - 10 Working Days',
    estimatedTimeHi: '5 - 10 कार्य दिवस',
    feeStructureEn: 'Govt eDistrict Portal Fee + Service Fee',
    feeStructureHi: 'सरकारी पोर्टल शुल्क + सामान्य सर्विस चार्ज',
    heroExcerptEn: 'Official government certificate establishing your permanent domicile in Uttarakhand, essential for UKPSC, UKSSSC government jobs, police recruitment, and state quota admissions.',
    heroExcerptHi: 'उत्तराखंड सरकारी नौकरी (UKSSSC, UKPSC, पुलिस भर्ती) व राज्य कोटा में एडमिशन हेतु आवश्यक स्थाई निवास प्रमाण पत्र बनवाएं।',

    whatIsItEn: 'The Uttarakhand Domicile / Permanent Residence Certificate (स्थाई निवास प्रमाण पत्र) is a vital legal document issued by the District Administration / Tehsildar proving that a person has been residing permanently in Uttarakhand for 15+ years or possesses ancestral immovable property in the state.',
    whatIsItHi: 'स्थाई निवास प्रमाण पत्र (मूल निवास) यह प्रमाणित करता है कि आप उत्तराखंड राज्य के स्थाई निवासी हैं। यह राज्य सरकार की सभी नौकरियों (UKSSSC, UKPSC, पुलिस भर्ती), कॉलेजों में राज्य कोटा सीटों और सरकारी योजनाओं का लाभ लेने के लिए सबसे महत्वपूर्ण दस्तावेज है।',

    importanceEn: [
      'Mandatory eligibility for Uttarakhand Government Jobs (Group C, Police, Forest Guard, UKPSC)',
      'Required for 85% State Quota reservation in medical, engineering, and polytechnic colleges',
      'Needed for state scholarships and government welfare schemes',
      'Permanent lifetime validity once issued (unless revoked by authority)'
    ],
    importanceHi: [
      'उत्तराखंड की सभी सरकारी नौकरियों (समूह-ग, पुलिस, वन दरोगा आदि) में अनिवार्य',
      'मेडिकल, इंजीनियरिंग व डिग्री कॉलेजों में 85% स्टेट कोटा हेतु आवश्यक',
      'उत्तराखंड राज्य छात्रवृत्ति योजनाओं के लिए जरूरी',
      'एक बार बनने के बाद यह जीवनभर के लिए मान्य रहता है'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Document Aggregation & Continuous Stay Verification',
        titleHi: 'दस्तावेज एकत्रीकरण व 15 वर्षीय निवास प्रमाण',
        descriptionEn: 'We verify your 15-year continuous stay proof in Uttarakhand (School marksheets from Class 1/5/10, Old Khatoni, or Parivar Register).',
        descriptionHi: 'उत्तराखंड में लगातार 15 वर्षों से रहने का प्रमाण (स्कूल मार्कशीट, पुरानी खतौनी या परिवार रजिस्टर) जाँचा जाता है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Apuni Sarkar Portal Application Submission',
        titleHi: 'अपनी सरकार पोर्टल पर ऑनलाइन फॉर्म भरना',
        descriptionEn: 'Application is submitted with digital photographs, self-declaration affidavit, parent residence proof, and Aadhaar card.',
        descriptionHi: 'पोर्टल पर आवेदक की फोटो, शपथ पत्र, माता-पिता का निवास प्रमाण और आधार कार्ड अपलोड किया जाता है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Revenue Inspector / Patwari Verification',
        titleHi: 'पटवारी/कानूनगो जांच एवं तहसीलदार संस्तुति',
        descriptionEn: 'Field verification is conducted by the area Patwari to confirm resident status and forwarded to the SDM/Tehsildar.',
        descriptionHi: 'क्षेत्रीय पटवारी द्वारा भौतिक सत्यापन कर रिपोर्ट तहसीलदार को प्रेषित की जाती है।'
      },
      {
        stepNumber: 4,
        titleEn: 'Issue of High-Security QR Coded Certificate',
        titleHi: 'सुरक्षित क्यूआर कोड युक्त प्रमाण पत्र जारी होना',
        descriptionEn: 'Digitally signed official certificate is generated with unique certificate number and verifiable barcode.',
        descriptionHi: 'डिजिटल हस्ताक्षर युक्त आधिकारिक प्रमाण पत्र जारी होता है जिसे आप हमारे पास से प्रिंट करवा सकते हैं।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Aadhaar Card of Applicant & Parents',
        nameHi: 'आवेदक तथा माता-पिता का आधार कार्ड',
        requirementEn: 'Clear copy with updated address',
        requirementHi: 'साफ प्रतिलिपि',
        mandatory: true
      },
      {
        nameEn: '10th / 12th / School Marksheets or School Leaving Certificate',
        nameHi: '10वीं/12वीं की मार्कशीट या स्कूल टीसी (उत्तराखंड के स्कूल से)',
        requirementEn: 'Proof of studying in Uttarakhand educational institutions',
        requirementHi: 'उत्तराखंड में शिक्षा ग्रहण करने का प्रमाण',
        mandatory: true
      },
      {
        nameEn: 'Parivar Register Nakal or Old Land Record (Khatoni)',
        nameHi: 'परिवार रजिस्टर नकल या जमीन की खतौनी (खसरा खतौनी)',
        requirementEn: 'Showing family roots in Uttarakhand',
        requirementHi: 'परिवार का पुराना रिकॉर्ड',
        mandatory: true
      },
      {
        nameEn: 'Self-Declaration Affidavit (शपथ पत्र)',
        nameHi: 'नोटरी या स्वप्रमाणित शपथ पत्र',
        requirementEn: 'Format available at Dream Pixel Cyber Cafe',
        requirementHi: 'हमारे केंद्र पर तुरंत तैयार किया जाता है',
        mandatory: true
      },
      {
        nameEn: 'Passport Size Photograph',
        nameHi: 'पासपोर्ट साइज रंगीन फोटो',
        requirementEn: 'Recent studio photo',
        requirementHi: 'नवीनतम फोटो',
        mandatory: true
      }
    ],

    expertTipsEn: [
      'Unlike income certificates which expire periodically, Uttarakhand Sthai Niwas Praman Patra has lifetime validity.',
      'Ensure you provide school certificates showing continuous education in Uttarakhand for smooth approval.'
    ],
    expertTipsHi: [
      'आय प्रमाण पत्र के विपरीत, मूल/स्थाई निवास प्रमाण पत्र आजीवन (Lifetime) मान्य होता है।',
      'उत्तराखंड के स्कूल/कॉलेज की मार्कशीट संलग्न करने से सत्यापन बहुत तेजी से होता है।'
    ],

    relatedToolIds: ['merge-pdf', 'compress-pdf', 'scan-to-pdf', 'rotate-pdf'],

    faqs: [
      {
        questionEn: 'How many days does it take to get Sthai Niwas Certificate in Khatima?',
        questionHi: 'स्थाई निवास प्रमाण पत्र बनने में कितना समय लगता है?',
        answerEn: 'Standard government processing takes 5 to 10 working days after patwari field verification. Once approved, you can download it instantly or collect a glossy printed copy from our store.',
        answerHi: 'पटवारी जांच और तहसीलदार अनुमोदन के पश्चात सामान्यतः 5 से 10 कार्य दिवस लगते हैं।'
      },
      {
        questionEn: 'Can married women apply for Domicile based on husband’s residence?',
        questionHi: 'क्या विवाहित महिलाएं पति के निवास के आधार पर मूल निवास बनवा सकती हैं?',
        answerEn: 'Yes, married women residing with their husband in Uttarakhand can apply by providing marriage certificate/affidavit along with their husband’s domicile and family register nakal.',
        answerHi: 'हाँ, विवाहित महिलाएं विवाह प्रमाण पत्र/शपथ पत्र तथा पति के स्थाई निवास व परिवार रजिस्टर के आधार पर आवेदन कर सकती हैं।'
      }
    ]
  },

  'online-forms': {
    slug: 'online-forms',
    serviceId: 'online-forms',
    titleEn: 'All Government Job & Competitive Exam Online Forms (SSC, UPSC, UKSSSC, Police, Railway)',
    titleHi: 'सरकारी नौकरी व प्रतियोगी परीक्षा ऑनलाइन फॉर्म: 100% त्रुटिरहित आवेदन',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Government Job Online Form Filling Center in Khatima | UKSSSC SSC Police',
    seoDescription: 'Error-free online application form filling for all Central & Uttarakhand State Govt jobs (SSC, UPSC, UKSSSC, UKPSC, Police, Army, Railway, Banking, Teaching) in Khatima.',
    keywords: ['Govt job form Khatima', 'UKSSSC form apply', 'SSC online form', 'Police bharti form', 'Admit card Khatima', 'Sarkari result form', 'Cyber cafe Khatima'],
    bannerBadgeEn: '100% Error-Free Guarantee',
    bannerBadgeHi: '100% त्रुटि-रहित आवेदन गारंटी',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 5,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://sssc.uk.gov.in/',
    officialPortalName: 'UKSSSC / SSC / UPSC Portals',
    estimatedTimeEn: 'Instant (15-30 Minutes per form)',
    estimatedTimeHi: 'तुरंत (15-30 मिनट में फॉर्म सबमिशन)',
    feeStructureEn: 'Govt Exam Fee + Nominal Cafe Service Charge',
    feeStructureHi: 'आधिकारिक परीक्षा शुल्क + मामूली कैफे चार्ज',
    heroExcerptEn: 'Never miss an exam deadline or risk form rejection due to incorrect photo size or signature errors. We ensure 100% accurate online submissions with printed fee receipts.',
    heroExcerptHi: 'गलत फोटो साइज या नाम की स्पेलिंग गलत होने के कारण फॉर्म रिजेक्ट होने का डर खत्म। सभी सरकारी भर्तियों के फॉर्म शत-प्रतिशत सही भरें।',

    whatIsItEn: 'Dream Pixel Technology provides professional online application submission for all central and state-level competitive examinations including UKSSSC, UKPSC, SSC (CGL, CHSL, MTS, GD Constable), UPSC, Indian Railways (RRB NTPC, Group D), Banking (IBPS, SBI), Indian Army Agniveer, Uttarakhand Police Constable/SI, and CTET/UTET teaching exams.',
    whatIsItHi: 'ड्रीम पिक्सल टेक्नोलॉजी सभी केंद्र व उत्तराखंड राज्य की सरकारी नौकरियों (UKSSSC, UKPSC, SSC, रेलवे, पुलिस, अग्निवीर, शिक्षक भर्ती, बैंकिंग) के ऑनलाइन फॉर्म अत्यंत सावधानीपूर्वक, सही डॉक्यूमेंट साइज व बिना किसी त्रुटि के भरने की विश्वसनीय सेवा प्रदान करता है।',

    importanceEn: [
      'Zero rejection risk: Photos, thumb impressions, and signatures resized to exact portal DPI specifications',
      'Timely alert notifications for upcoming exam dates, admit cards, and result scorecards',
      'Instant online fee payment via secure UPI/Net Banking with verifiable confirmation receipt',
      'Assistance with EWS, OBC non-creamy layer, and Domicile quota selection'
    ],
    importanceHi: [
      'फॉर्म रिजेक्ट होने का कोई खतरा नहीं: फोटो, हस्ताक्षर व दस्तावेज सही साइज में अपलोड',
      'एडमिट कार्ड आने व परीक्षा तिथि की समय पर सूचना',
      'सुरक्षित ऑनलाइन फीस भुगतान और पक्की प्रिंटेड रसीद',
      'आरक्षण (EWS, OBC, SC/ST, स्थाई निवास) का सही चुनाव'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Notification & Eligibility Analysis',
        titleHi: 'विज्ञापन व योग्यता की सटीक जांच',
        descriptionEn: 'We verify age limits, educational qualifications, caste certificates, and typing speed requirements as per official notification.',
        descriptionHi: 'आधिकारिक नोटिफिकेशन के अनुसार आयु सीमा, शैक्षणिक योग्यता और जरूरी प्रमाण पत्रों की जांच की जाती है।'
      },
      {
        stepNumber: 2,
        titleEn: 'One-Time Registration (OTR) & Profile Creation',
        titleHi: 'वन टाइम रजिस्ट्रेशन (OTR) व प्रोफाइल निर्माण',
        descriptionEn: 'Creation and update of UKSSSC/UKPSC/SSC OTR profile with applicant personal, academic, and reservation details.',
        descriptionHi: 'पोर्टल पर ओटीआर प्रोफाइल बनाकर शैक्षणिक योग्यता और अनुभव का सही विवरण दर्ज किया जाता है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Precision Image Resizing & Upload',
        titleHi: 'सटीक फोटो, हस्ताक्षर व डॉक्यूमेंट रीसाइज़िंग',
        descriptionEn: 'Using our in-house tools, your passport photo with date stamp (if required) and signature are compressed to exact KB limits (e.g. 20-50KB).',
        descriptionHi: 'हमारे विशेष टूल्स द्वारा फोटो पर नाम/दिनांक डालकर पोर्टल के नियमानुसार 20KB से 50KB में तैयार कर अपलोड किया जाता है।'
      },
      {
        stepNumber: 4,
        titleEn: 'Fee Payment & Printed Final Application Form',
        titleHi: 'सुरक्षित फीस भुगतान व फाइनल प्रिंटआउट',
        descriptionEn: 'Online examination fee is processed through secure gateway, and high-quality printed multi-page application form is handed over.',
        descriptionHi: 'सुरक्षित ऑनलाइन भुगतान के बाद फाइनल सबमिटेड फॉर्म और फीस रसीद का प्रिंटआउट आपको तुरंत दिया जाता है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: '10th, 12th & Graduation Marksheets & Certificates',
        nameHi: '10वीं, 12वीं एवं स्नातक मार्कशीट व प्रमाण पत्र',
        requirementEn: 'Roll numbers, passing year, total & obtained marks',
        requirementHi: 'रोल नंबर, प्राप्तांक और प्रतिशत विवरण',
        mandatory: true
      },
      {
        nameEn: 'Aadhaar Card',
        nameHi: 'आधार कार्ड',
        requirementEn: 'Identity proof and address details',
        requirementHi: 'पहचान व पते के लिए',
        mandatory: true
      },
      {
        nameEn: 'Recent Passport Size Color Photo (with white background)',
        nameHi: 'नवीनतम पासपोर्ट साइज रंगीन फोटो (सफेद बैकग्राउंड)',
        requirementEn: 'Clear photo without cap, mask or dark glasses',
        requirementHi: 'बिना चश्मे व टोपी के साफ फोटो',
        mandatory: true
      },
      {
        nameEn: 'Applicant Signature on White Paper',
        nameHi: 'सादे सफेद कागज पर स्पष्ट हस्ताक्षर',
        requirementEn: 'Running handwriting in dark blue/black ink',
        requirementHi: 'नीली या काली स्याही में',
        mandatory: true
      },
      {
        nameEn: 'Caste / Domicile / EWS Certificate (If applying for reservation)',
        nameHi: 'जाति / मूल निवास / ईडब्ल्यूएस प्रमाण पत्र (आरक्षण हेतु)',
        requirementEn: 'Valid certificate number and issuing authority',
        requirementHi: 'प्रमाण पत्र संख्या व जारी दिनांक',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'Many SSC and Police portals require photos taken within the last 3 months with the date printed on the bottom.',
      'Always save your Registration ID and Password securely. We also maintain a safe, confidential record for our regular students.'
    ],
    expertTipsHi: [
      'कई परीक्षाओं (जैसे SSC/पुलिस) में फोटो पर 3 महीने के अंदर की तारीख का होना अनिवार्य होता है।',
      'अपने रजिस्ट्रेशन नंबर व पासवर्ड को सुरक्षित रखें। हमारे पास भी नियमित छात्रों का रिकॉर्ड सुरक्षित रहता है।'
    ],

    relatedToolIds: ['compress-pdf', 'jpg-to-pdf', 'merge-pdf', 'scan-to-pdf'],

    faqs: [
      {
        questionEn: 'Can I apply for government job forms from home via WhatsApp?',
        questionHi: 'क्या मैं घर बैठे व्हाट्सएप पर डॉक्यूमेंट भेजकर फॉर्म भरवा सकता हूँ?',
        answerEn: 'Yes! Hundreds of students in Khatima and nearby villages send their marksheets, photo, and signature on WhatsApp 7830842056. We fill the form, send you a preview to verify details, make the fee payment, and send the final PDF.',
        answerHi: 'हाँ! आप अपने दस्तावेज हमारे व्हाट्सएप नंबर 7830842056 पर भेज सकते हैं। हम फॉर्म भरकर आपको प्रीव्यू दिखाएंगे और आपकी अनुमति के बाद सबमिट कर फाइनल पीडीएफ भेज देंगे।'
      },
      {
        questionEn: 'Do you also provide admit card download and colored prints?',
        questionHi: 'क्या एडमिट कार्ड आने पर प्रिंट भी मिल जाएगा?',
        answerEn: 'Yes! As soon as admit cards are released, you can collect glossy color prints of your admit card along with mandatory exam instructions and self-declaration forms.',
        answerHi: 'हाँ! एडमिट कार्ड जारी होते ही आप तुरंत साफ कलर प्रिंटआउट हमारे स्टोर से प्राप्त कर सकते हैं।'
      }
    ]
  },

  'web-dev': {
    slug: 'web-dev',
    serviceId: 'web-dev',
    titleEn: 'Professional Website Development & Custom Web Apps in Khatima',
    titleHi: 'प्रोफेशनल वेबसाइट डेवलपमेंट व वेब ऍप्लिकेशन्स निर्माण सेवा',
    category: 'digital',
    categoryLabelEn: 'Digital & Tech Solutions',
    categoryLabelHi: 'डिजिटल एवं टेक सॉल्यूशंस',
    seoTitle: 'Website Design & Development Company in Khatima Uttarakhand',
    seoDescription: 'Custom, high-speed, mobile-friendly website development, e-commerce stores, cyber cafe portals, school websites, and SEO in Khatima, Uttarakhand by Dream Pixel Technology.',
    keywords: ['Website design Khatima', 'Web development Uttarakhand', 'Ecommerce website Khatima', 'Shop website maker', 'School website design', 'Dream Pixel Technology'],
    bannerBadgeEn: 'Modern Next.js & React Tech Stack',
    bannerBadgeHi: 'आधुनिक हाई-स्पीड टेक स्टैक',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 6,
    author: 'Dream Pixel Tech Engineering',
    estimatedTimeEn: '3 - 7 Working Days',
    estimatedTimeHi: '3 - 7 कार्य दिवस',
    feeStructureEn: 'Affordable Transparent Packages (Starting at Best Rates)',
    feeStructureHi: 'सुलभ और किफायती पैकेज (व्यापार अनुसार)',
    heroExcerptEn: 'Scale your business with an ultra-fast, mobile-responsive, and SEO-optimized website that turns local visitors into paying customers on Google Search and WhatsApp.',
    heroExcerptHi: 'अपनी दुकान, स्कूल, क्लिनिक, होटल या स्टार्टअप को गूगल पर लाएं। सुपर-फास्ट और मोबाइल-फ्रेंडली वेबसाइट जो आपके बिजनेस की सेल 3 गुना बढ़ाए।',

    whatIsItEn: 'Dream Pixel Technology is Khatima’s premier web development agency, building tailor-made, ultra-responsive, and blazing-fast websites using modern frameworks (Next.js, React, Tailwind CSS, Node.js). Whether you need a local shop showcase, a school portal, an appointment booking system, or a full-scale e-commerce store with UPI payment gateway, we deliver top-tier digital experiences.',
    whatIsItHi: 'ड्रीम पिक्सल टेक्नोलॉजी खटीमा की अग्रणी टेक एजेंसी है, जो दुकानों, शोरूम, स्कूलों, डॉक्टरों और कंपनियों हेतु आधुनिक, सुरक्षित और बेहद तेज लोड होने वाली वेबसाइट्स बनाती है। गूगल सर्च और मोबाइल पर सबसे आगे दिखने वाली वेबसाइट्स हमारे द्वारा तैयार की जाती हैं।',

    importanceEn: [
      'Build immediate trust and credibility with 24/7 online presence',
      'Appear on top of Google Search when local customers look for your services in Khatima & Uttarakhand',
      'Direct WhatsApp click-to-chat integration for instant customer inquiries and bookings',
      '100% mobile-friendly layout optimized for smartphones, tablets, and laptops'
    ],
    importanceHi: [
      '24/7 ऑनलाइन उपस्थिति से ग्राहकों में तुरंत विश्वसनीयता और ब्रांड वैल्यू बनती है',
      'गूगल सर्च पर खटीमा व उत्तराखंड के ग्राहकों द्वारा सर्च करने पर आपका बिजनेस सबसे ऊपर दिखेगा',
      'डायरेक्ट व्हाट्सएप चैट बटन जिससे ग्राहक सीधे बात और आर्डर कर सकें',
      'मोबाइल और कंप्यूटर पर तेज स्पीड से चलने वाली डिजाइन'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Requirement Brief & Strategy Consultation',
        titleHi: 'आवश्यकता विश्लेषण एवं रणनीति',
        descriptionEn: 'We understand your business goals, target audience, services list, brand colors, and desired features.',
        descriptionHi: 'हम आपके व्यापार के उद्देश्य, सेवाओं की सूची और जरूरी फीचर्स को समझकर रूपरेखा तैयार करते हैं।'
      },
      {
        stepNumber: 2,
        titleEn: 'UI/UX Design & High-Converting Layout',
        titleHi: 'आकर्षक यूआई/यूएक्स डिजाइन',
        descriptionEn: 'Crafting clean, responsive wireframes with modern typography, engaging visuals, and prominent call-to-action buttons.',
        descriptionHi: 'ग्राहकों को आकर्षित करने वाले सुंदर लेआउट, बैनर्स और स्पष्ट बटन्स तैयार किए जाते हैं।'
      },
      {
        stepNumber: 3,
        titleEn: 'Full-Stack Coding & Fast Cloud Deployment',
        titleHi: 'कोडिंग एवं सुरक्षित क्लाउड डिप्लॉयमेंट',
        descriptionEn: 'Building with secure code, SSL encryption, Google SEO schema markup, and super-fast cloud server hosting.',
        descriptionHi: 'एसएसएल सिक्योरिटी, गूगल एसईओ और सुपर-फास्ट सर्वर पर वेबसाइट को लाइव किया जाता है।'
      },
      {
        stepNumber: 4,
        titleEn: 'Google Search Console & Business WhatsApp Integration',
        titleHi: 'गूगल सर्च कंसोल व व्हाट्सएप इंटीग्रेशन',
        descriptionEn: 'Connecting your domain with Google Search, Google Maps, and automated WhatsApp inquiry pipelines.',
        descriptionHi: 'वेबसाइट को गूगल सर्च में इंडेक्स किया जाता है ताकि ग्राहक सर्च करते ही आपकी वेबसाइट पर पहुंचें।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Business Name, Logo & Contact Details',
        nameHi: 'बिजनेस का नाम, लोगो व संपर्क जानकारी',
        requirementEn: 'Phone, email, shop address, opening hours',
        requirementHi: 'मोबाइल नंबर, ईमेल व दुकान का पता',
        mandatory: true
      },
      {
        nameEn: 'List of Products / Services Offered',
        nameHi: 'उत्पादों या सेवाओं की सूची व विवरण',
        requirementEn: 'Short descriptions, prices, or catalogs',
        requirementHi: 'सेवाओं का संक्षिप्त विवरण',
        mandatory: true
      },
      {
        nameEn: 'Shop / Work Photos or Videos',
        nameHi: 'दुकान, ऑफिस या प्रोडक्ट्स की अच्छी फोटो',
        requirementEn: 'High-res photos for gallery and hero section',
        requirementHi: 'गैलरी में लगाने हेतु फोटो',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'A website integrated with WhatsApp generates 4x more direct local leads compared to static phone numbers.',
      'We also configure free Google Analytics so you can track how many people visit your website daily.'
    ],
    expertTipsHi: [
      'व्हाट्सएप बटन युक्त वेबसाइट से सामान्य फोन नंबर की तुलना में 4 गुना ज्यादा ग्राहक सीधे संपर्क करते हैं।',
      'हम गूगल एनालिटिक्स भी सेट करते हैं जिससे आप देख सकें कि रोजाना कितने लोग आपकी साइट देख रहे हैं।'
    ],

    relatedToolIds: ['ai-summarizer', 'pdf-to-markdown', 'html-to-pdf'],

    faqs: [
      {
        questionEn: 'How much does a complete business website cost in Khatima?',
        questionHi: 'एक बिजनेस वेबसाइट बनवाने में कितना खर्च आता है?',
        answerEn: 'We offer highly cost-effective packages tailored for local small businesses, schools, and shops starting from nominal rates including domain, SSL security, and hosting.',
        answerHi: 'हम स्थानीय दुकानों, स्कूलों और स्टार्टअप्स के बजट के अनुसार बहुत ही उचित दरों पर डोमेन, होस्टिंग और एसएसएल सहित सम्पूर्ण पैकेज देते हैं।'
      },
      {
        questionEn: 'Will my website work smoothly on mobile phones?',
        questionHi: 'क्या वेबसाइट मोबाइल पर अच्छी तरह खुलेगी?',
        answerEn: 'Absolutely! 100% of our websites are designed with a mobile-first philosophy, ensuring ultra-fast load times (under 1 second) on 4G/5G mobile networks.',
        answerHi: 'बिल्कुल! हमारी सभी वेबसाइट्स मोबाइल-फ्रेंडली होती हैं और 4G/5G पर 1 सेकंड के अंदर खुलती हैं।'
      }
    ]
  },

  'ayushman-card': {
    slug: 'ayushman-card',
    serviceId: 'ayushman-card',
    titleEn: 'Ayushman Bharat Golden Card (PMJAY) Online Application & Print',
    titleHi: 'आयुष्मान भारत कार्ड (₹5 लाख तक मुफ्त इलाज) ऑनलाइन आवेदन व प्रिंट',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Ayushman Bharat Golden Card Maker in Khatima | PMJAY Scheme',
    seoDescription: 'Check Ayushman Bharat PMJAY eligibility, make golden cards for all family members, and get waterproof PVC printed health cards in Khatima.',
    keywords: ['Ayushman card Khatima', 'PMJAY card Uttarakhand', 'Free hospital treatment', 'Golden health card', 'Ayushman PVC print', 'Cyber cafe Khatima'],
    bannerBadgeEn: '₹5 Lakh Free Medical Cover',
    bannerBadgeHi: '₹5 लाख का मुफ्त सालाना इलाज',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 4,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://beneficiary.nha.gov.in/',
    officialPortalName: 'National Health Authority (NHA Beneficiary Portal)',
    estimatedTimeEn: '15 - 30 Minutes',
    estimatedTimeHi: '15 - 30 मिनट में तैयार',
    feeStructureEn: 'Nominal Cafe Assistance & PVC Printing Fee',
    feeStructureHi: 'उचित ऑनलाइन सेवा व पीवीसी प्रिंट शुल्क',
    heroExcerptEn: 'Protect your entire family from hospital bills with the government Ayushman Golden Card offering up to ₹5,00,000 cashless medical coverage every year.',
    heroExcerptHi: 'अस्पताल के भारी खर्चों से मुक्ति पाएं। पूरे परिवार का आयुष्मान गोल्डन कार्ड बनवाएं और सरकारी व प्राइवेट अस्पतालों में ₹5 लाख तक का मुफ्त इलाज पाएं।',

    whatIsItEn: 'The Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY / AB-PMJAY) is the world’s largest government-funded healthcare scheme. It provides a health cover of ₹5,00,000 per family per year for secondary and tertiary care hospitalization across public and empaneled private hospitals in India.',
    whatIsItHi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY) भारत सरकार की सबसे बड़ी स्वास्थ्य योजना है। इसके तहत पात्र परिवारों को प्रतिवर्ष ₹5 लाख तक का कैशलेस व मुफ्त इलाज सरकारी तथा सूचीबद्ध प्राइवेट अस्पतालों में मिलता है।',

    importanceEn: [
      'Cashless hospital admission, surgeries, medicines, and ICU treatments up to ₹5 Lakh/year',
      'Valid across thousands of empaneled private and government hospitals nationwide',
      'Covers pre-existing diseases from day one with no waiting period',
      'Covers all eligible family members listed on the NFSA Ration Card or SECC database'
    ],
    importanceHi: [
      'सालाना ₹5 लाख तक का अस्पताल में मुफ्त ऑपरेशन, दवाइयां व इलाज',
      'पूरे भारत के हजारों सरकारी व टॉप प्राइवेट अस्पतालों में मान्य',
      'पहले से मौजूद बीमारियों का भी पहले दिन से इलाज',
      'राशन कार्ड में दर्ज परिवार के सभी सदस्यों के लिए मान्य'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'PMJAY Beneficiary Eligibility Search',
        titleHi: 'आयुष्मान लाभार्थी पात्रता खोज',
        descriptionEn: 'We search your name in the PMJAY beneficiary database using your Ration Card number, Aadhaar number, or PMJAY Family ID.',
        descriptionHi: 'राशन कार्ड नंबर या आधार नंबर द्वारा पोर्टल पर परिवार की पात्रता चेक की जाती है।'
      },
      {
        stepNumber: 2,
        titleEn: 'eKYC via Aadhaar OTP or Biometric Scan',
        titleHi: 'आधार ओटीपी अथवा बायोमेट्रिक ई-केवाईसी',
        descriptionEn: 'Instant e-KYC is performed to match the member’s name, photo, and date of birth with UIDAI records.',
        descriptionHi: 'सदस्य का आधार ओटीपी या बायोमेट्रिक फिंगरप्रिंट द्वारा तुरंत ई-केवाईसी सत्यापन किया जाता है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Instant Golden Card Approval & PVC Print',
        titleHi: 'आयुष्मान कार्ड अप्रूवल व पीवीसी प्लास्टिक प्रिंट',
        descriptionEn: 'Upon instant verification, the official Ayushman Bharat Card with PMJAY ID and QR code is printed on waterproof PVC plastic.',
        descriptionHi: 'सत्यापन के तुरंत बाद कार्ड डाउनलोड कर मजबूत वाटरप्रूफ पीवीसी प्लास्टिक पर प्रिंट कर दिया जाता है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Ration Card (NFSA / State Ration Card)',
        nameHi: 'राशन कार्ड (सफेद / पीला / गुलाबी)',
        requirementEn: 'Must contain member names',
        requirementHi: 'जिसमें परिवार के सदस्यों के नाम दर्ज हों',
        mandatory: true
      },
      {
        nameEn: 'Aadhaar Card of each family member',
        nameHi: 'सभी सदस्यों का आधार कार्ड',
        requirementEn: 'Linked with active mobile for OTP',
        requirementHi: 'मोबाइल नंबर लिंक सहित',
        mandatory: true
      }
    ],

    expertTipsEn: [
      'Even if only one member in your family has an Ayushman Card, cards for all other members listed on the ration card can be generated instantly.',
      'Always keep the laminated PVC card with you during any hospital emergency for immediate admission.'
    ],
    expertTipsHi: [
      'यदि परिवार में एक व्यक्ति का कार्ड बन चुका है तो बाकी सभी सदस्यों का कार्ड भी तुरंत बनाया जा सकता है।',
      'इमरजेंसी के समय तुरंत कैशलेस एडमिशन हेतु ओरिजिनल पीवीसी कार्ड हमेशा साथ रखें।'
    ],

    relatedToolIds: ['scan-to-pdf', 'compress-pdf', 'jpg-to-pdf'],

    faqs: [
      {
        questionEn: 'How much money is charged for treatment under Ayushman Card?',
        questionHi: 'आयुष्मान कार्ड से इलाज में कितना पैसा लगता है?',
        answerEn: 'Treatment is 100% free (zero cost) up to ₹5,00,000 per family per year in all empaneled hospitals including medicines, diagnostics, and doctor fees.',
        answerHi: 'सूचीबद्ध अस्पतालों में ₹5 लाख तक का इलाज, दवाइयां, जांच व ऑपरेशन 100% बिल्कुल मुफ्त होता है।'
      },
      {
        questionEn: 'Can senior citizens (70+ years) get the new Ayushman Vaya Vandana card?',
        questionHi: 'क्या 70 वर्ष से अधिक उम्र के बुजुर्गों का नया कार्ड बनता है?',
        answerEn: 'Yes! Under the new government policy, all senior citizens aged 70 and above receive a dedicated top-up health cover of ₹5 Lakh irrespective of income. We generate this card in 10 minutes.',
        answerHi: 'हाँ! 70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिकों को ₹5 लाख का अतिरिक्त मुफ्त स्वास्थ्य बीमा मिलता है, जिसे हम तुरंत बनाते हैं।'
      }
    ]
  },

  'parivar-register': {
    slug: 'parivar-register',
    serviceId: 'parivar-register',
    titleEn: 'Uttarakhand Parivar Register Nakal (परिवार रजिस्टर नकल) Online Download',
    titleHi: 'उत्तराखंड परिवार रजिस्टर नकल ऑनलाइन निकालें व सत्यापित प्रति',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'Parivar Register Nakal Download Khatima Uttarakhand Online',
    seoDescription: 'Download verified digital Parivar Register Nakal for Khatima, Udham Singh Nagar, Uttarakhand online. Official eSwaraj/Panchayat record print.',
    keywords: ['Parivar register nakal Khatima', 'Family register Uttarakhand', 'Panchayat nakal online', 'Khatima eSwaraj', 'Parivar nakal print', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'Official Panchayat Record',
    bannerBadgeHi: 'आधिकारिक पंचायती राज रिकॉर्ड',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 4,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://panchayatiraj.uk.gov.in/',
    officialPortalName: 'Panchayati Raj Uttarakhand Portal',
    estimatedTimeEn: '10 - 15 Minutes (Instant)',
    estimatedTimeHi: '10 - 15 मिनट (तत्काल)',
    feeStructureEn: 'Nominal Service & Printing Charges',
    feeStructureHi: 'उचित सर्विस व प्रिंटिंग चार्ज',
    heroExcerptEn: 'Instant digital search and certified copy print of your Uttarakhand Gram Panchayat / Ward Parivar Register showing family head, members, relation, and age details.',
    heroExcerptHi: 'अपनी ग्राम पंचायत अथवा नगर पालिका के परिवार रजिस्टर की प्रमाणित डिजिटल नकल मात्र 10 मिनट में प्राप्त करें।',

    whatIsItEn: 'Parivar Register Nakal (परिवार रजिस्टर की नकल) is the official local government registry maintained by the Gram Panchayat / Village Development Officer (VDO) in Uttarakhand. It lists all members of a family living under one roof, their parentage, gender, date of birth, caste, and occupation.',
    whatIsItHi: 'परिवार रजिस्टर नकल ग्राम पंचायत व पंचायती राज विभाग द्वारा तैयार किया जाने वाला सबसे बुनियादी सरकारी दस्तावेज है। इसमें परिवार के मुखिया, उनके बच्चों व अन्य सदस्यों के नाम, संबंध, जन्मतिथि व जाति का प्रमाणित विवरण दर्ज होता है।',

    importanceEn: [
      'Mandatory document for making Income, Caste, and Domicile (Sthai Niwas) certificates',
      'Required for Ration Card member addition and separation',
      'Essential proof for government scholarships, school admissions, and pensions',
      'Official proof of lineage and family ancestry in Uttarakhand'
    ],
    importanceHi: [
      'आय, जाति और स्थाई निवास प्रमाण पत्र बनवाने हेतु अनिवार्य दस्तावेज',
      'राशन कार्ड में नया नाम जोड़ने या यूनिट अलग करने के लिए जरूरी',
      'छात्रवृत्ति, वृद्धावस्था/विधवा पेंशन व सरकारी योजनाओं के लिए आवश्यक',
      'उत्तराखंड में परिवार व वंशावली का प्राथमिक सरकारी प्रमाण'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'District, Block & Gram Panchayat Selection',
        titleHi: 'जिला, ब्लॉक व ग्राम पंचायत का चयन',
        descriptionEn: 'We select your exact administrative Block (Khatima, Sitarganj, etc.) and Gram Panchayat / Ward.',
        descriptionHi: 'आपके जिले, विकासखंड (ब्लॉक) और संबंधित ग्राम पंचायत का चयन किया जाता है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Family Head / House Number Search',
        titleHi: 'परिवार के मुखिया अथवा मकान नंबर से खोज',
        descriptionEn: 'Searching the digitized Panchayat records by Family Head name, House Number, or Member Aadhaar.',
        descriptionHi: 'डिजिटल रिकॉर्ड में मुखिया के नाम या मकान नंबर से परिवार की प्रविष्टि खोजी जाती है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Verification & High-Quality Certified Print',
        titleHi: 'सत्यापन एवं स्पष्ट प्रिंटआउट',
        descriptionEn: 'Verifying all member names, dates of birth, and printing a crisp official certified copy for administrative use.',
        descriptionHi: 'सभी सदस्यों के नाम का मिलान कर साफ व स्पष्ट प्रतिलिपि तुरंत प्रिंट कर दी जाती है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Gram Panchayat Name & Village/Ward Name',
        nameHi: 'ग्राम पंचायत का नाम एवं गांव / वार्ड',
        requirementEn: 'Correct spelling of village',
        requirementHi: 'सही गांव का नाम',
        mandatory: true
      },
      {
        nameEn: 'Name of Family Head (मुखिया का नाम)',
        nameHi: 'परिवार के मुखिया का नाम',
        requirementEn: 'As recorded in old records',
        requirementHi: 'पुराने रिकॉर्ड अनुसार',
        mandatory: true
      },
      {
        nameEn: 'Aadhaar Card (For verification)',
        nameHi: 'आधार कार्ड (पहचान सत्यापन हेतु)',
        requirementEn: 'Any family member’s Aadhaar',
        requirementHi: 'परिवार के किसी सदस्य का',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'Always check that names of newborn children or married spouses are updated in your Panchayat register to avoid issues during government applications.',
      'We also assist in drafting application letters to the Village Development Officer (VDO) for adding new names.'
    ],
    expertTipsHi: [
      'नवविवाहित वधु या नवजात बच्चों का नाम परिवार रजिस्टर में दर्ज होना आवश्यक है।',
      'नाम जोड़ने हेतु ग्राम विकास अधिकारी (VDO) को दिए जाने वाले प्रार्थना पत्र का प्रारूप भी हम तैयार करते हैं।'
    ],

    relatedToolIds: ['scan-to-pdf', 'merge-pdf', 'compress-pdf'],

    faqs: [
      {
        questionEn: 'How soon can I get Parivar Register Nakal at Dream Pixel Technology?',
        questionHi: 'परिवार रजिस्टर की नकल कितनी देर में मिल जाती है?',
        answerEn: 'It takes just 5 to 10 minutes! You can also WhatsApp us your Village name and Family Head name, and we will send the digital PDF directly to your phone.',
        answerHi: 'मात्र 5 से 10 मिनट में! आप व्हाट्सएप पर भी अपना गांव व मुखिया का नाम भेजकर डिजिटल पीडीएफ तुरंत मंगवा सकते हैं।'
      }
    ]
  },

  'epf-withdrawal': {
    slug: 'epf-withdrawal',
    serviceId: 'epf-withdrawal',
    titleEn: 'EPFO PF Online Withdrawal, Pension Claim & UAN KYC Guide',
    titleHi: 'ईपीएफओ (PF) ऑनलाइन पैसा निकासी, पेंशन क्लेम व यूएएन केवाईसी',
    category: 'govt',
    categoryLabelEn: 'Citizen & Govt Services',
    categoryLabelHi: 'सरकारी एवं नागरिक सेवाएं',
    seoTitle: 'EPFO PF Withdrawal & Claim Online Khatima | Form 31, 19, 10C',
    seoDescription: 'Apply online for full PF withdrawal (Form 19), advance PF for medical/construction/illness (Form 31), pension claim (Form 10C), and UAN KYC activation in Khatima.',
    keywords: ['PF withdrawal Khatima', 'EPFO online claim', 'PF advance Form 31', 'Form 19 PF full settlement', 'UAN activation', 'Cyber cafe Khatima'],
    bannerBadgeEn: 'Direct Bank Account Transfer',
    bannerBadgeHi: 'सीधे बैंक खाते में पीएफ राशि',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 5,
    author: 'Dream Pixel Cyber Team',
    officialPortalUrl: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/',
    officialPortalName: 'EPFO Unified Member Portal',
    estimatedTimeEn: 'Claim in 15 Mins | Bank Credit in 3 - 7 Days',
    estimatedTimeHi: '15 मिनट में क्लेम आवेदन | 3 से 7 दिन में बैंक में क्रेडिट',
    feeStructureEn: 'Nominal Claim Assistance Charges',
    feeStructureHi: 'उचित ऑनलाइन आवेदन शुल्क',
    heroExcerptEn: 'Withdraw your hard-earned Provident Fund (PF) money online without visiting company offices. Fast processing for PF Advance, Full Settlement, and Pension.',
    heroExcerptHi: 'कंपनी या ऑफिस के चक्कर काटे बिना अपने पीएफ खाते से एडवांस या पूरा पैसा सीधे अपने बैंक खाते में पाएं। 100% सुरक्षित ऑनलाइन क्लेम सेवा।',

    whatIsItEn: 'The Employees’ Provident Fund Organisation (EPFO) manages statutory retirement and savings funds for Indian employees. Online PF withdrawal allows members to withdraw non-refundable advance funds (Form 31) during employment, full accumulated balance (Form 19) after leaving a job, and EPS pension benefits (Form 10C) directly into their verified bank account.',
    whatIsItHi: 'ईपीएफओ (EPFO) निजी व सरकारी कंपनियों के कर्मचारियों का प्रोविडेंट फंड प्रबंधित करता है। ऑनलाइन पीएफ क्लेम द्वारा आप नौकरी में रहते हुए एडवांस पीएफ (बीमारी, मकान निर्माण, शादी आदि हेतु) तथा नौकरी छोड़ने के बाद पूरा पीएफ व पेंशन का पैसा सीधे अपने बैंक खाते में प्राप्त कर सकते हैं।',

    importanceEn: [
      'Quick financial support during medical emergencies, wedding, or home renovation (Form 31)',
      '100% paperless transfer directly into your Aadhaar-linked bank account in 3-7 working days',
      'Claim your EPS monthly pension or one-time pension withdrawal amount (Form 10C)',
      'Avoid company delays and tedious manual paperwork'
    ],
    importanceHi: [
      'इमरजेंसी, शादी, बीमारी या मकान निर्माण हेतु तुरंत एडवांस निकासी (फॉर्म 31)',
      'बिना किसी कागजी झंझट के 3 से 7 दिनों में सीधे बैंक खाते में पैसा ट्रांसफर',
      'पेंशन (EPS) का पैसा निकालने या ट्रांसफर करने की सुविधा',
      'कंपनी के चक्कर काटे बिना घर बैठे ऑनलाइन क्लेम'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'UAN Login & KYC Verification (Aadhaar, PAN & Bank)',
        titleHi: 'यूएएन लॉगिन व केवाईसी जांच',
        descriptionEn: 'We log into your EPFO Unified Portal using your 12-digit UAN and password, ensuring your bank passbook/cheque and PAN are verified.',
        descriptionHi: 'आपके 12 अंकों के यूएएन नंबर द्वारा लॉगिन कर बैंक खाता, पैन कार्ड और आधार केवाईसी का सत्यापन किया जाता है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Online Claim Selection (Form 31 / 19 / 10C)',
        titleHi: 'उचित क्लेम फॉर्म का चयन (Form 31 / 19 / 10C)',
        descriptionEn: 'Selecting Advance PF for working employees or Full Final Settlement for resigned employees along with Date of Exit.',
        descriptionHi: 'कार्यरत कर्मचारियों के लिए एडवांस अथवा नौकरी छोड़ने पर फुल सेटलमेंट व पेंशन फॉर्म का चयन किया जाता है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Upload Cancelled Cheque / Bank Passbook Copy',
        titleHi: 'कैंसल चेक अथवा बैंक पासबुक अपलोड',
        descriptionEn: 'Clear image of cancelled cheque showing your printed Name, Account Number, and IFSC code is uploaded.',
        descriptionHi: 'जिसमें आपका नाम, खाता संख्या और आईएफएससी कोड साफ दिखे, ऐसा चेक या पासबुक अपलोड की जाती है।'
      },
      {
        stepNumber: 4,
        titleEn: 'Aadhaar OTP e-Sign & Tracking Number',
        titleHi: 'आधार ओटीपी द्वारा फाइनल सबमिशन व ट्रैकिंग',
        descriptionEn: 'Final claim is e-signed with Aadhaar OTP. We provide you an official Claim Tracking Reference Number.',
        descriptionHi: 'आधार ओटीपी द्वारा क्लेम सबमिट होता है और आपको क्लेम ट्रैकिंग नंबर की रसीद तुरंत दी जाती है।'
      }
    ],

    requiredDocuments: [
      {
        nameEn: 'Universal Account Number (UAN) & Password',
        nameHi: '12 अंकों का यूएएन (UAN) नंबर व पासवर्ड',
        requirementEn: 'If password forgotten, we reset it via OTP',
        requirementHi: 'पासवर्ड भूलने पर हम नया बना देते हैं',
        mandatory: true
      },
      {
        nameEn: 'Aadhaar Card Linked Active Mobile',
        nameHi: 'आधार कार्ड से लिंक चालू मोबाइल नंबर',
        requirementEn: 'Must be active to receive EPFO OTP',
        requirementHi: 'ओटीपी प्राप्त करने हेतु जरूरी',
        mandatory: true
      },
      {
        nameEn: 'Cancelled Cheque Leaf or Bank Passbook Front Page',
        nameHi: 'कैंसल चेक या बैंक पासबुक की साफ फोटो',
        requirementEn: 'Name, Account No & IFSC clearly visible',
        requirementHi: 'नाम व खाता संख्या साफ दिखना चाहिए',
        mandatory: true
      },
      {
        nameEn: 'PAN Card (For claims above ₹50,000 to save TDS)',
        nameHi: 'पैन कार्ड (50 हजार से अधिक राशि पर टीडीएस बचाने हेतु)',
        requirementEn: 'Linked with EPFO account',
        requirementHi: 'टीडीएस कटौती से बचने हेतु',
        mandatory: false
      }
    ],

    expertTipsEn: [
      'Ensure your name on your bank account, Aadhaar, and EPFO records match identically to avoid claim rejection.',
      'For PF advance under "Illness / Outbreak of Pandemic", funds are usually approved within 72 hours without requiring employer signature.'
    ],
    expertTipsHi: [
      'बैंक खाते, आधार और पीएफ में नाम की स्पेलिंग एक समान होनी चाहिए ताकि क्लेम रिजेक्ट न हो।',
      'बीमारी या महामारी एडवांस का पैसा सबसे तेजी से (3 दिन के अंदर) पास होता है।'
    ],

    relatedToolIds: ['compress-pdf', 'scan-to-pdf', 'jpg-to-pdf'],

    faqs: [
      {
        questionEn: 'How many days does EPFO take to credit money into bank account?',
        questionHi: 'पीएफ का पैसा बैंक खाते में आने में कितने दिन लगते हैं?',
        answerEn: 'Once the online claim is submitted, EPFO processes and disburses the amount directly to your bank account via NEFT within 3 to 7 working days.',
        answerHi: 'ऑनलाइन क्लेम सबमिट होने के बाद सामान्यतः 3 से 7 कार्य दिवसों में राशि आपके बैंक खाते में क्रेडिट हो जाती है।'
      },
      {
        questionEn: 'What if I forgot my UAN password?',
        questionHi: 'यदि मैं अपना यूएएन पासवर्ड भूल गया हूँ तो क्या होगा?',
        answerEn: 'Don’t worry! We can reset your UAN password instantly using your Aadhaar card and registered mobile OTP at our center.',
        answerHi: 'चिंता की कोई बात नहीं! हम आपके आधार और मोबाइल ओटीपी द्वारा तुरंत नया पासवर्ड बना देते हैं।'
      }
    ]
  }
};

import { SERVICES, ServiceItem } from '@/lib/data';

/**
 * Returns a rich service article for any service ID/slug.
 * If explicitly defined in SERVICE_ARTICLES, returns it.
 * Otherwise, generates a comprehensive, SEO-optimized article dynamically from SERVICES data.
 */
export function getServiceArticle(slugOrId: string): ServiceDetailArticle | null {
  if (SERVICE_ARTICLES[slugOrId]) {
    return SERVICE_ARTICLES[slugOrId];
  }

  const baseService = SERVICES.find((s) => s.id === slugOrId);
  if (!baseService) return null;

  // Category labels
  const catLabels = {
    govt: { en: 'Citizen & Govt Services', hi: 'सरकारी एवं नागरिक सेवाएं' },
    digital: { en: 'Digital & Tech Solutions', hi: 'डिजिटल एवं टेक सॉल्यूशंस' },
    printing: { en: 'Printing & Documentation', hi: 'प्रिंटिंग एवं डाक्यूमेंट्स' },
    business: { en: 'Business & Registration', hi: 'बिजनेस एवं रजिस्ट्रेशन' },
  };

  const catMeta = catLabels[baseService.category] || { en: 'Cyber Cafe Service', hi: 'साइबर कैफे सेवा' };

  return {
    slug: baseService.id,
    serviceId: baseService.id,
    titleEn: `${baseService.titleEn} - Online Application & Service Guide in Khatima`,
    titleHi: `${baseService.titleHi} - ऑनलाइन आवेदन एवं सम्पूर्ण सेवा गाइड`,
    category: baseService.category,
    categoryLabelEn: catMeta.en,
    categoryLabelHi: catMeta.hi,
    seoTitle: `${baseService.titleEn} in Khatima | Dream Pixel Cyber Cafe`,
    seoDescription: `${baseService.descriptionEn} Fast turnaround (${baseService.turnaroundEn}), verified processing, and doorstep delivery across Khatima, Uttarakhand.`,
    keywords: [baseService.titleEn, baseService.titleHi, 'Cyber cafe Khatima', 'Dream Pixel Technology', 'Online services Uttarakhand', 'CSC center Khatima'],
    bannerBadgeEn: 'Verified & Trusted Service',
    bannerBadgeHi: 'प्रमाणित एवं विश्वसनीय सेवा',
    publishedDate: '2026-08-20',
    readingTimeMinutes: 4,
    author: 'Dream Pixel Team',
    estimatedTimeEn: baseService.turnaroundEn,
    estimatedTimeHi: baseService.turnaroundHi,
    feeStructureEn: baseService.priceEstimate,
    feeStructureHi: baseService.priceEstimate,
    heroExcerptEn: baseService.descriptionEn,
    heroExcerptHi: baseService.descriptionHi,
    
    whatIsItEn: `${baseService.titleEn} is a specialized service provided by Dream Pixel Technology Khatima designed to deliver fast, verified, and 100% error-free execution for citizens, students, and businesses across Uttarakhand.`,
    whatIsItHi: `${baseService.titleHi} ड्रीम पिक्सल टेक्नोलॉजी खटीमा द्वारा प्रदान की जाने वाली एक प्रमुख सेवा है, जो नागरिकों, विद्यार्थियों व व्यापारियों को त्वरित और विश्वसनीय डिजिटल समाधान प्रदान करती है।`,
    
    importanceEn: [
      'Save valuable time with zero queues and direct online assistance',
      '100% accuracy and strict data privacy with modern digital infrastructure',
      'Doorstep delivery and instant WhatsApp updates on 7830842056 / 9412901832',
      'Affordable government norm pricing with printed tax/acknowledgement slips'
    ],
    importanceHi: [
      'लंबी कतारों और समय की बर्बादी से मुक्ति, घर बैठे कार्य संपन्न',
      '100% सटीकता और सुरक्षित डाटा प्राइवेसी',
      'व्हाट्सएप पर तुरंत अपडेट और होम डिलीवरी सुविधा',
      'पारदर्शी सरकारी शुल्क और पक्की रसीद'
    ],

    processSteps: [
      {
        stepNumber: 1,
        titleEn: 'Send Documents via WhatsApp or In-Store Visit',
        titleHi: 'व्हाट्सएप पर दस्तावेज भेजें या दुकान पर पधारें',
        descriptionEn: 'Share clear photos of your required certificates or visit our center at Sitarganj Road, Khatima.',
        descriptionHi: 'अपने आवश्यक दस्तावेजों की साफ फोटो व्हाट्सएप पर भेजें अथवा खटीमा स्थित हमारे सेंटर पर आएं।'
      },
      {
        stepNumber: 2,
        titleEn: 'Online Verification & Application Processing',
        titleHi: 'ऑनलाइन सत्यापन व आवेदन प्रक्रिया',
        descriptionEn: 'Our experienced operators verify details, resize files, and process your request on official secure portals.',
        descriptionHi: 'हमारे अनुभवी ऑपरेटर द्वारा दस्तावेजों की जांच कर आधिकारिक पोर्टल पर सही प्रक्रिया पूर्ण की जाती है।'
      },
      {
        stepNumber: 3,
        titleEn: 'Delivery of Final Document / Certificate',
        titleHi: 'फाइनल दस्तावेज / प्रिंटआउट प्राप्ति',
        descriptionEn: 'Receive the final high-resolution PDF on WhatsApp and collect your glossy printed/laminated copy.',
        descriptionHi: 'व्हाट्सएप पर फाइनल डिजिटल कॉपी प्राप्त करें और हमारे पास से पक्का प्रिंटआउट प्राप्त करें।'
      }
    ],

    requiredDocuments: baseService.requiredDocsEn.map((doc, idx) => ({
      nameEn: doc,
      nameHi: baseService.requiredDocsHi[idx] || doc,
      requirementEn: 'Clear readable original copy or photo',
      requirementHi: 'साफ व स्पष्ट प्रति',
      mandatory: true
    })),

    expertTipsEn: [
      'Send original scanned copies rather than photos of photocopies for best printing clarity.',
      'You can use our free browser tools to compress PDFs or merge multiple documents before sending.'
    ],
    expertTipsHi: [
      'बेहतर प्रिंटिंग व जल्दी स्वीकृति हेतु हमेशा मूल दस्तावेज की साफ फोटो भेजें।',
      'आप हमारे ऑनलाइन टूल्स द्वारा दस्तावेजों का साइज कम या पीडीएफ बना सकते हैं।'
    ],

    relatedToolIds: ['compress-pdf', 'scan-to-pdf', 'jpg-to-pdf', 'merge-pdf'],

    faqs: [
      {
        questionEn: `What is the estimated turnaround time for ${baseService.titleEn}?`,
        questionHi: `${baseService.titleHi} में कितना समय लगता है?`,
        answerEn: `The standard turnaround time is ${baseService.turnaroundEn}. Same-day expedited assistance is also available upon request.`,
        answerHi: `इस सेवा का सामान्य समय ${baseService.turnaroundHi} है। आवश्यकता पड़ने पर तत्काल सेवा भी उपलब्ध है।`
      },
      {
        questionEn: `How can I pay for this service?`,
        questionHi: `इस सेवा का भुगतान कैसे किया जा सकता है?`,
        answerEn: 'We accept all convenient payment modes including PhonePe, Google Pay, Paytm UPI, Bank Transfer, and Cash.',
        answerHi: 'आप PhonePe, Google Pay, Paytm UPI, बैंक ट्रांसफर अथवा नकद द्वारा आसानी से भुगतान कर सकते हैं।'
      }
    ]
  };
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map((s) => s.id);
}

export function getRelatedServices(currentServiceId: string, limit = 3): ServiceItem[] {
  const current = SERVICES.find((s) => s.id === currentServiceId);
  if (!current) return SERVICES.slice(0, limit);
  
  // Prefer same category, then others
  const sameCat = SERVICES.filter((s) => s.id !== currentServiceId && s.category === current.category);
  if (sameCat.length >= limit) {
    return sameCat.slice(0, limit);
  }
  const remaining = SERVICES.filter((s) => s.id !== currentServiceId && s.category !== current.category);
  return [...sameCat, ...remaining].slice(0, limit);
}

