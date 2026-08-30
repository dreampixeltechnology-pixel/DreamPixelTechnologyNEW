export interface ToolStep {
  stepNumber: number;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

export interface ToolFaq {
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export interface ToolMetadata {
  id: string;
  nameEn: string;
  nameHi: string;
  taglineEn: string;
  taglineHi: string;
  category: 'pdf' | 'image' | 'govt' | 'utility' | 'guide';
  categoryLabelEn: string;
  categoryLabelHi: string;
  badge: string;
  iconName: string;
  shortDescEn: string;
  shortDescHi: string;
  longDescriptionEn: string;
  longDescriptionHi: string;
  keyFeaturesEn: string[];
  keyFeaturesHi: string[];
  supportedFormatsEn: string;
  supportedFormatsHi: string;
  privacyGuaranteeEn: string;
  privacyGuaranteeHi: string;
  steps: ToolStep[];
  faqs: ToolFaq[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface ToolCategory {
  id: 'all' | 'pdf' | 'image' | 'govt' | 'utility' | 'guide';
  nameEn: string;
  nameHi: string;
  icon: string;
  descriptionEn: string;
  descriptionHi: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'all',
    nameEn: 'All Free Tools',
    nameHi: 'सभी मुफ्त टूल्स',
    icon: 'Sparkles',
    descriptionEn: 'Browse all browser-based PDF, image, photo & utility tools.',
    descriptionHi: 'ब्राउज़र आधारित सभी उपयोगी डिजिटल टूल्स देखें।',
  },
  {
    id: 'pdf',
    nameEn: 'PDF Tools',
    nameHi: 'पीडीएफ टूल्स',
    icon: 'FileText',
    descriptionEn: 'Merge, split, compress, and organize PDF documents.',
    descriptionHi: 'पीडीएफ मर्ज, स्प्लिट और सुरक्षित बनाएं।',
  },
  {
    id: 'image',
    nameEn: 'Image & Photo',
    nameHi: 'फोटो एवं कंप्रेस',
    icon: 'ImageIcon',
    descriptionEn: 'Compress MB to KB, join images side-by-side, enhance scans.',
    descriptionHi: 'फोटो साइज कम करें, दो फोटो जोड़ें व साफ स्कैन बनाएं।',
  },
  {
    id: 'govt',
    nameEn: 'Govt Exam & Forms',
    nameHi: 'सरकारी फॉर्म व परीक्षा',
    icon: 'FileBadge',
    descriptionEn: 'Resize photo & signature for SSC, UPSC, Police & UKSSSC forms.',
    descriptionHi: 'SSC, UPSC, UKSSSC व पुलिस भर्ती हेतु फोटो-साइन रीसाइज व पासपोर्ट शीट।',
  },
  {
    id: 'utility',
    nameEn: 'Smart Utilities & QR',
    nameHi: 'क्यूआर व कनवर्टर',
    icon: 'QrCode',
    descriptionEn: 'Instant UPI QR code generator and image format converter.',
    descriptionHi: 'UPI पेमेंट क्यूआर कोड बनाएं व इमेज फॉर्मेट तुरंत बदलें।',
  },
  {
    id: 'guide',
    nameEn: 'Guides & Knowledge Hub',
    nameHi: 'गाइड व ब्लॉग ज्ञान केंद्र',
    icon: 'BookOpen',
    descriptionEn: 'Citizen guides, eDistrict tutorials, photo specs & cyber cafe tips.',
    descriptionHi: 'सरकारी योजनाओं, ई-डिस्ट्रिक्ट फॉर्म व परीक्षा फोटो नियमों की पूरी गाइड।',
  },
];

export const TOOLS_DATA: ToolMetadata[] = [
  {
    id: 'pdf-compressor',
    nameEn: 'PDF Size Compressor (Reduce/Increase KB)',
    nameHi: 'पीडीएफ साइज कम/ज्यादा करें (Compress PDF)',
    taglineEn: 'Reduce or increase your PDF file size strictly to meet online form upload limits.',
    taglineHi: 'ऑनलाइन फॉर्म के लिए पीडीएफ का साइज कम या ज्यादा करें।',
    category: 'pdf',
    categoryLabelEn: 'PDF Tools',
    categoryLabelHi: 'पीडीएफ टूल्स',
    badge: 'Trending',
    iconName: 'Minimize',
    shortDescEn: 'Easily compress your scanned PDFs or documents to specific sizes (e.g. under 200KB) for government job forms and portals without losing readability.',
    shortDescHi: 'सरकारी फॉर्म्स (SSC, UPSC) के लिए अपनी पीडीएफ फाइल का साइज 200KB या 500KB से कम करें। क्वालिटी बिल्कुल साफ रहेगी।',
    longDescriptionEn: 'Struggling to upload your Aadhaar, Marksheet, or Certificate because the PDF is too large? Our PDF Size Compressor allows you to rasterize and compress your PDF document to fit the strict file size limits of government exam portals (like under 200KB or 500KB). You can adjust the quality slider to increase or decrease the final PDF size while previewing the estimated size.',
    longDescriptionHi: 'क्या आपकी पीडीएफ फाइल बड़ी होने के कारण फॉर्म में अपलोड नहीं हो रही है? हमारा पीडीएफ साइज कंप्रेसर टूल आपको फाइल को अपनी जरूरत के अनुसार (जैसे 200KB या 500KB से कम) सेट करने की सुविधा देता है। क्वालिटी स्लाइडर से आप फाइल का साइज कम या ज्यादा कर सकते हैं।',
    keyFeaturesEn: [
      'Adjustable compression level to meet exact KB requirements',
      'Client-side processing: Your private documents never leave your device',
      'Perfect for SSC, UPSC, Bank, and State Police exam forms',
      'Rasterizes vectors to standard web-ready images for maximum compression'
    ],
    keyFeaturesHi: [
      'जरूरत के अनुसार साइज कम या ज्यादा करने के लिए एडजस्टेबल स्लाइडर',
      'प्राइवेट और सुरक्षित: कोई सर्वर अपलोड नहीं',
      'एसएससी, बैंक और राज्य पुलिस भर्ती फॉर्म के लिए बेस्ट',
      'पूरी पीडीएफ को वेब-फ्रेंडली साइज में आसानी से बदलें'
    ],
    supportedFormatsEn: 'PDF (.pdf)',
    supportedFormatsHi: 'पीडीएफ (.pdf)',
    privacyGuaranteeEn: '100% Secure. File processing happens directly in your browser. No files are uploaded to our servers.',
    privacyGuaranteeHi: '100% सुरक्षित। सारा काम आपके फोन या कंप्यूटर में ही होता है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload PDF',
        titleHi: 'पीडीएफ अपलोड करें',
        descriptionEn: 'Select the PDF file you want to compress.',
        descriptionHi: 'वह पीडीएफ चुनें जिसका साइज कम या ज्यादा करना है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Set Quality',
        titleHi: 'क्वालिटी सेट करें',
        descriptionEn: 'Use the slider to choose your desired compression level (Low size vs High quality).',
        descriptionHi: 'स्लाइडर की मदद से अपनी जरूरत के अनुसार क्वालिटी और साइज सेट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Compress & Save',
        titleHi: 'कंप्रेस और सेव करें',
        descriptionEn: 'Click Compress, check the new file size, and download your optimized PDF.',
        descriptionHi: 'कंप्रेस बटन दबाएं, नया साइज चेक करें और अपनी पीडीएफ सेव करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How can I compress my Aadhaar PDF under 200KB?',
        questionHi: 'आधार पीडीएफ को 200KB से कम कैसे करें?',
        answerEn: 'Simply upload your Aadhaar PDF, set the compression slider to "Medium" or "High Compression", and process it. If it\'s still large, lower the quality a bit more.',
        answerHi: 'अपनी आधार पीडीएफ अपलोड करें, स्लाइडर को "मीडियम" या "हाई कंप्रेशन" पर सेट करें और कंप्रेस करें।'
      },
      {
        questionEn: 'Will compressing the PDF make it unreadable?',
        questionHi: 'क्या कंप्रेस करने से फाइल धुंधली हो जाएगी?',
        answerEn: 'Our tool optimizes the DPI and JPEG quality intelligently so that documents remain perfectly readable for official verifications even at lower file sizes.',
        answerHi: 'नहीं! हमारा टूल इस तरह काम करता है कि फाइल का साइज कम होने पर भी वह पढ़ने योग्य और बिल्कुल साफ रहती है।'
      }
    ],
    seoTitle: 'Compress PDF Online Free — Reduce PDF Size in KB | Dream Pixel Khatima',
    seoDescription: 'Reduce PDF file size in KB online. Compress Aadhaar, Marksheets, and Certificates to 100KB, 200KB, or 500KB for SSC, UPSC, and government job forms.',
    keywords: ['compress pdf online', 'reduce pdf size in kb', 'pdf size reducer for exam forms', 'compress aadhaar pdf']
  },
  {
    id: 'merge-pdf',
    nameEn: 'Merge Multiple PDFs',
    nameHi: 'पीडीएफ मर्ज करें (Merge PDF Online)',
    taglineEn: 'Combine 2 or more PDF documents into a single organized file in seconds.',
    taglineHi: 'दो या दो से अधिक पीडीएफ फाइलों को जोड़कर एक सिंगल पीडीएफ बनाएं।',
    category: 'pdf',
    categoryLabelEn: 'PDF Tools',
    categoryLabelHi: 'पीडीएफ टूल्स',
    badge: 'Most Popular',
    iconName: 'Combine',
    shortDescEn: 'Combine multiple PDF files (e.g. Aadhaar, Marksheet, Domicile) in custom order with 100% privacy and zero server upload.',
    shortDescHi: 'आधार कार्ड, मार्कशीट, निवास प्रमाण पत्र आदि कई पीडीएफ फाइलों को एक साथ जोड़ें। पूरी तरह सुरक्षित और तेज।',
    longDescriptionEn: 'Our online PDF merger allows you to combine multiple PDF files into one clean, continuous document right inside your browser. Whether you need to attach educational certificates for UKSSSC or SSC government job applications, compile bank statements for loan approvals, or organize office reports, this tool merges your documents in seconds without sending your confidential data to any external server.',
    longDescriptionHi: 'हमारा ऑनलाइन पीडीएफ मर्जर आपको कई पीडीएफ दस्तावेजों को एक क्रमबद्ध फाइल में जोड़ने की सुविधा देता है। चाहे सरकारी नौकरी (UKSSSC, SSC) के लिए मार्कशीट और आधार एक साथ लगाना हो, या बैंक स्टेटमेंट और बिल एक फाइल में तैयार करना हो—यह टूल बिना किसी सर्वर अपलोड के सीधे आपके फोन या कंप्यूटर के ब्राउज़र में काम करता है।',
    keyFeaturesEn: [
      'Zero server upload — 100% private client-side processing',
      'Drag, drop, and rearrange files in any preferred sequence',
      'Preserves original crystal-clear resolution and bookmarks',
      'Supports large files without annoying limits or watermarks',
      'Instant download with one click on mobile or desktop'
    ],
    keyFeaturesHi: [
      'कोई सर्वर अपलोड नहीं — आपके डिवाइस में 100% सुरक्षित और प्राइवेट',
      'फाइलों को अपनी पसंद के क्रम में आसानी से लगाएं',
      'ओरिजिनल क्वालिटी और फॉन्ट बिल्कुल साफ सुरक्षित रहते हैं',
      'बिना किसी वॉटरमार्क और बिना किसी शुल्क के तुरंत डाउनलोड',
      'मोबाइल फोन और कंप्यूटर दोनों पर सुपरफास्ट'
    ],
    supportedFormatsEn: 'PDF (.pdf)',
    supportedFormatsHi: 'पीडीएफ (.pdf)',
    privacyGuaranteeEn: 'Files are processed locally via WebAssembly in your browser memory. Dream Pixel Technology never reads, stores, or transmits your files.',
    privacyGuaranteeHi: 'फाइलें सीधे आपके ब्राउज़र में प्रोसेस होती हैं। ड्रीम पिक्सल टेक्नोलॉजी कभी भी आपकी फाइलों को स्टोर या शेयर नहीं करती।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload PDF Files',
        titleHi: 'पीडीएफ फाइलें चुनें',
        descriptionEn: 'Click the upload box or drag and drop 2 or more PDF files you want to combine.',
        descriptionHi: 'अपलोड बॉक्स पर क्लिक करें या जिन पीडीएफ फाइलों को जोड़ना है उन्हें चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Arrange Sequence & Review',
        titleHi: 'क्रम चेक करें',
        descriptionEn: 'Verify the list of selected files. Remove any unwanted file or add more.',
        descriptionHi: 'चयनित फाइलों की लिस्ट देखें और आवश्यकतानुसार क्रम चेक करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Merge & Download',
        titleHi: 'मर्ज करें और डाउनलोड करें',
        descriptionEn: 'Click "Merge & Download PDF" to instantly generate and save your combined file.',
        descriptionHi: '"मर्ज करें और डाउनलोड करें" बटन दबाएं और तुरंत अपनी फाइल सेव करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Is my data secure while merging PDFs online?',
        questionHi: 'क्या ऑनलाइन पीडीएफ मर्ज करते समय मेरी फाइल सुरक्षित रहती है?',
        answerEn: 'Yes, 100%! All processing happens locally on your device using JavaScript and WebAssembly. Your confidential documents are never uploaded to any remote server.',
        answerHi: 'जी हाँ, 100% सुरक्षित है! सारा काम आपके मोबाइल/कंप्यूटर के ब्राउज़र में ही होता है, कोई भी फाइल किसी सर्वर पर नहीं भेजी जाती।'
      },
      {
        questionEn: 'Can I merge Aadhaar Card and 10th Marksheet for job forms?',
        questionHi: 'क्या मैं नौकरी के फॉर्म हेतु आधार और 10वीं मार्कशीट मर्ज कर सकता हूँ?',
        answerEn: 'Absolutely. Many exam portals like SSC, UKSSSC, and UPSC require all educational and ID proofs in a single combined PDF under 2MB. This tool is perfect for that.',
        answerHi: 'बिल्कुल। एसएससी, पुलिस भर्ती और उत्तराखंड यूकेएसएसएससी के फॉर्म में सभी डाक्यूमेंट्स एक सिंगल पीडीएफ में अपलोड करने होते हैं।'
      },
      {
        questionEn: 'Is there any limit or watermark added to the merged PDF?',
        questionHi: 'क्या मर्ज की गई पीडीएफ में कोई वॉटरमार्क आता है?',
        answerEn: 'No! There is zero watermark and no hidden fee. The exported file is 100% clean and ready for official submission.',
        answerHi: 'नहीं! इसमें कोई वॉटरमार्क नहीं आता। आपको बिल्कुल साफ और ओरिजिनल क्वालिटी फाइल मिलती है।'
      }
    ],
    seoTitle: 'Merge PDF Online Free — Combine Multiple PDF Files in Browser | Dream Pixel Khatima',
    seoDescription: 'Merge multiple PDF documents into a single file for free. Fast, private, zero server upload, no watermarks. Perfect for SSC, UPSC, and UKSSSC online form submissions.',
    keywords: ['merge pdf online', 'combine pdf files free', 'pdf merger khatima', 'merge documents for ssc uksssc', 'online pdf joiner']
  },
  {
    id: 'img-to-pdf',
    nameEn: 'Images to PDF Maker',
    nameHi: 'फोटो से पीडीएफ बनाएं (Images to PDF Converter)',
    taglineEn: 'Convert multiple JPG, PNG or WEBP photos into a clean printable PDF.',
    taglineHi: 'गैलरी की फोटो व डाक्यूमेंट्स को उच्च क्वालिटी प्रिंटेबल पीडीएफ में बदलें।',
    category: 'pdf',
    categoryLabelEn: 'PDF Tools',
    categoryLabelHi: 'पीडीएफ टूल्स',
    badge: 'Fast & HD',
    iconName: 'FileStack',
    shortDescEn: 'Turn phone camera snaps of documents, certificates, or bills into professional A4 or Letter PDFs.',
    shortDescHi: 'मोबाइल से खींचे फोटो, बिल और मार्कशीट को साफ-सुथरे A4 साइज पीडीएफ डॉक्यूमेंट में कन्वर्ट करें।',
    longDescriptionEn: 'Easily turn phone photos, scanned receipts, assignments, or ID card photos into a clean, standardized PDF file. You can select page orientation (Portrait or Landscape), adjust margins, and download high-resolution multi-page PDF documents ideal for official email submissions, college assignments, and government portal uploads.',
    longDescriptionHi: 'मोबाइल कैमरे से खींची गई तस्वीरों, रसीदों, असाइनमेंट या पहचान पत्रों को एक सुंदर A4 साइज पीडीएफ में बदलें। आप पेज ओरिएंटेशन (पोर्ट्रेट या लैंडस्केप) और मार्जिन सेट कर सकते हैं। यह कॉलेज प्रोजेक्ट, नौकरी आवेदन और ऑफिशियल ईमेल के लिए सबसे उपयुक्त टूल है।',
    keyFeaturesEn: [
      'Batch upload multiple images at once from gallery or camera',
      'Choose Portrait or Landscape orientation with custom margins',
      'Auto-fits pictures to standard A4 sheet size',
      'High-speed conversion without image compression distortion',
      'Ready for printing on any color or black & white printer'
    ],
    keyFeaturesHi: [
      'गैलरी से एक साथ कई फोटो सेलेक्ट करें',
      'पोर्ट्रेट या लैंडस्केप ओरिएंटेशन और मार्जिन चुनें',
      'फोटो को अपने आप A4 पेज साइज में फिट करता है',
      'फोटो क्वालिटी बिना खराब हुए हाई-डेफिनिशन पीडीएफ',
      'दुकान पर प्रिंट कराने या ऑनलाइन सबमिट करने हेतु तैयार'
    ],
    supportedFormatsEn: 'JPG, JPEG, PNG, WEBP, BMP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'Processed 100% in your device browser. No image data is stored on remote servers.',
    privacyGuaranteeHi: 'आपकी तस्वीरें सीधे आपके फोन/कंप्यूटर में कन्वर्ट होती हैं। कोई सर्वर स्टोरेज नहीं है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Select Images',
        titleHi: 'फोटो चुनें',
        descriptionEn: 'Pick one or more images from your gallery or desktop.',
        descriptionHi: 'अपनी गैलरी से वे सभी तस्वीरें चुनें जिन्हें पीडीएफ में बदलना है।'
      },
      {
        stepNumber: 2,
        titleEn: 'Customize Page Setup',
        titleHi: 'पेज सेटिंग चुनें',
        descriptionEn: 'Select Portrait (Vertical) or Landscape (Horizontal) and set margins.',
        descriptionHi: 'पेज का रुख (पोर्ट्रेट या लैंडस्केप) और मार्जिन चुनें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Convert & Save PDF',
        titleHi: 'पीडीएफ बनाएं व डाउनलोड करें',
        descriptionEn: 'Click Convert to PDF to generate and download your high-quality file.',
        descriptionHi: '"कन्वर्ट टू पीडीएफ" दबाएं और फाइल तुरंत डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How many photos can I convert into one PDF?',
        questionHi: 'एक पीडीएफ में कितनी फोटो जोड़ सकते हैं?',
        answerEn: 'You can convert 20, 50, or more photos into a single PDF without limits.',
        answerHi: 'आप 20, 50 या उससे भी ज्यादा तस्वीरें एक साथ एक पीडीएफ में बदल सकते हैं।'
      },
      {
        questionEn: 'Will the text on my documents stay readable?',
        questionHi: 'क्या डॉक्यूमेंट पर लिखा टेक्स्ट साफ दिखेगा?',
        answerEn: 'Yes! The tool preserves the full resolution of your camera captures so text and signatures remain crisp.',
        answerHi: 'जी हाँ! फोटो की ओरिजिनल क्लैरिटी बनी रहती है ताकि टेक्स्ट और साइन बिल्कुल साफ रहें।'
      }
    ],
    seoTitle: 'Image to PDF Converter Free — JPG & PNG to PDF Online | Dream Pixel Khatima',
    seoDescription: 'Convert JPG, PNG, and camera photos to high-quality PDF in seconds. Free, private, and custom A4 margin support for citizen and student documents.',
    keywords: ['image to pdf maker', 'jpg to pdf converter online', 'photo to pdf khatima', 'convert images to pdf free']
  },
  {
    id: 'img-merger',
    nameEn: 'Image Merger (Side by Side / Grid)',
    nameHi: 'इमेज मर्जर (दो फोटो जोड़ें — Side by Side)',
    taglineEn: 'Join two or more photos horizontally, vertically or side-by-side.',
    taglineHi: 'आधार कार्ड के आगे-पीछे या दो फोटो को एक साथ आसानी से जोड़ें।',
    category: 'image',
    categoryLabelEn: 'Image & Photo',
    categoryLabelHi: 'फोटो एवं कंप्रेस',
    badge: 'Photo Joiner',
    iconName: 'Layers',
    shortDescEn: 'Merge front & back of Aadhaar card, PAN, or multiple photos horizontally or vertically with custom borders.',
    shortDescHi: 'आधार कार्ड या पैन कार्ड के आगे और पीछे के हिस्से को एक फोटो में जोड़ें।',
    longDescriptionEn: 'Join multiple photos into a single image seamlessly. Highly recommended for joining the front and back of Aadhaar cards, Voter IDs, Driving Licenses, or before-and-after comparison photos. Customize layout direction (Horizontal side-by-side or Vertical stacked) and border spacing for clean presentation.',
    longDescriptionHi: 'दो या दो से अधिक तस्वीरों को एक फोटो में जोड़ें। आधार कार्ड के आगे और पीछे का हिस्सा, वोटर आईडी, ड्राइविंग लाइसेंस या पासपोर्ट की दोनों साइड्स एक साथ जोड़ने के लिए यह सबसे बेहतरीन टूल है। आप बॉर्डर का रंग व चौड़ाई भी तय कर सकते हैं।',
    keyFeaturesEn: [
      'Horizontal (Side by Side) or Vertical (Stacked) merging',
      'Grid layout for multiple passport photos or identity cards',
      'Adjustable border spacing and border background color',
      'Auto aligns image heights and widths for perfect symmetry',
      'Instant export in high quality PNG format'
    ],
    keyFeaturesHi: [
      'हॉरिजॉन्टल (अगल-बगल) या वर्टिकल (ऊपर-नीचे) जोड़ने की सुविधा',
      'बॉर्डर की चौड़ाई और बैकग्राउंड कलर अपनी पसंद अनुसार सेट करें',
      'दोनों फोटो को बराबर साइज में ऑटो-अलाइन करता है',
      'आधार कार्ड, वोटर कार्ड व पैन कार्ड हेतु बेस्ट टूल',
      'हाई क्वालिटी पीएनजी में तुरंत डाउनलोड'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'Rendered directly on your device HTML5 Canvas. Zero data leaves your computer/mobile.',
    privacyGuaranteeHi: 'सीधे आपके फोन/पीसी के कैनवास पर तैयार होता है। कोई डाटा बाहर नहीं जाता।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload 2 or More Photos',
        titleHi: 'दो या अधिक फोटो चुनें',
        descriptionEn: 'Upload front and back pictures of your document or any images.',
        descriptionHi: 'अपने डॉक्यूमेंट के आगे और पीछे की फोटो चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Direction & Border',
        titleHi: 'दिशा व बॉर्डर चुनें',
        descriptionEn: 'Pick Side by Side (Horizontal) or Stacked (Vertical), and set border thickness.',
        descriptionHi: 'अगल-बगल या ऊपर-नीचे का विकल्प चुनें और बॉर्डर सेट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Combine & Download',
        titleHi: 'जोड़ें और डाउनलोड करें',
        descriptionEn: 'Preview the unified image and download in crystal clear resolution.',
        descriptionHi: 'जुड़ी हुई फोटो का प्रीव्यू देखें और डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How to join front and back of Aadhaar card in one photo?',
        questionHi: 'आधार कार्ड के आगे और पीछे का भाग एक फोटो में कैसे जोड़ें?',
        answerEn: 'Upload both pictures into this tool, select "Side by Side (Horizontal)" layout, and click Join Images. You will get a single combined photo instantly.',
        answerHi: 'दोनों फोटो अपलोड करें, "Horizontal (Side by Side)" विकल्प चुनें और "Join Images" दबाएं। तुरंत एक सिंगल फोटो मिल जाएगी।'
      }
    ],
    seoTitle: 'Join Two Images Online — Merge Front & Back ID Photos | Dream Pixel Khatima',
    seoDescription: 'Join two photos side by side or vertically online for free. Perfect for merging front and back of Aadhaar card, PAN card, and driving license.',
    keywords: ['join two photos online', 'merge aadhaar front and back', 'image joiner online free', 'photo side by side maker']
  },
  {
    id: 'img-compressor',
    nameEn: 'Image Compressor (KB Reducer)',
    nameHi: 'इमेज कंप्रेसर (KB साइज कम करें)',
    taglineEn: 'Reduce photo MB/KB size with adjustable quality for faster uploads.',
    taglineHi: 'फोटो की क्वालिटी बनाए रखते हुए फाइल साइज (MB to KB) तुरंत कम करें।',
    category: 'image',
    categoryLabelEn: 'Image & Photo',
    categoryLabelHi: 'फोटो एवं कंप्रेस',
    badge: 'KB Reducer',
    iconName: 'Minimize2',
    shortDescEn: 'Compress large 5MB camera photos down to 50KB, 100KB, or 200KB for job portals without blurriness.',
    shortDescHi: '5MB की बड़ी फोटो को 50KB या 100KB में कम करें ताकि ऑनलाइन फॉर्म में आसानी से अपलोड हो सके।',
    longDescriptionEn: 'Most online recruitment portals (SSC, UPSC, NTA, UKSSSC, State Police) restrict image uploads to strictly under 50KB or 100KB. Our intelligent client-side image compressor balances compression algorithms to minimize file weight while preserving facial details, document text, and signatures.',
    longDescriptionHi: 'सरकारी नौकरी फॉर्म और एडमिशन पोर्टलों पर फोटो साइज 20KB से 50KB या 100KB के बीच ही अपलोड होती है। यह टूल बिना चेहरे या लिखावट को धुंधला किए फाइल का साइज तुरंत घटाता है।',
    keyFeaturesEn: [
      'Target KB selector (e.g. 50KB, 100KB, 200KB, 500KB)',
      'Real-time before & after file size comparison',
      'Dual slider for manual quality and dimension control',
      'Retains clean color profile and sharpness',
      'Super fast execution in under 1 second'
    ],
    keyFeaturesHi: [
      'मनचाहा साइज (जैसे 50KB, 100KB, 200KB) चुनने की सुविधा',
      'कंप्रेस करने से पहले और बाद का साइज लाइव देखें',
      'फोटो की चमक और शार्पनेस सुरक्षित रहती है',
      'सरकारी फॉर्म में 100% स्वीकार्य',
      '1 सेकंड से भी कम समय में तैयार'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'Instant in-memory processing. Your photos are never sent across the internet.',
    privacyGuaranteeHi: '100% इन-मेमोरी प्रोसेसिंग। आपकी फोटो इंटरनेट पर कहीं नहीं भेजी जाती।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Heavy Photo',
        titleHi: 'बड़ी फोटो चुनें',
        descriptionEn: 'Select any large image from your camera or gallery.',
        descriptionHi: 'गैलरी से कोई भी फोटो चुनें जिसका साइज कम करना हो।'
      },
      {
        stepNumber: 2,
        titleEn: 'Adjust Quality or Target KB',
        titleHi: 'साइज सेट करें',
        descriptionEn: 'Move the quality slider or pick a preset like 50KB or 100KB.',
        descriptionHi: 'क्वालिटी स्लाइडर से मनचाहा साइज (जैसे 50KB) सेट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Compress & Save',
        titleHi: 'कंप्रेस करें व डाउनलोड करें',
        descriptionEn: 'Review the reduced size and download your optimized image.',
        descriptionHi: 'नया साइज देखें और कम्प्रेस्ड फोटो डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How to reduce photo size to 50KB for online form?',
        questionHi: 'सरकारी फॉर्म हेतु फोटो साइज 50KB कैसे करें?',
        answerEn: 'Upload your photo, set the Target Max Size to 50KB, and click Compress. The tool will automatically scale the image to stay below 50KB while retaining high clarity.',
        answerHi: 'फोटो अपलोड करें, टारगेट साइज 50KB चुनें और कंप्रेस बटन दबाएं। तुरंत 50KB के अंदर फोटो मिल जाएगी।'
      }
    ],
    seoTitle: 'Compress Image to 50KB / 100KB Online Free — KB Reducer | Dream Pixel Khatima',
    seoDescription: 'Reduce image size in KB online without losing quality. Compress photo to 20KB, 50KB, 100KB for SSC, UPSC, and online job portal uploads.',
    keywords: ['image compressor kb reducer', 'compress image to 50kb online', 'reduce photo size in kb free', 'image resizer for online forms']
  },
  {
    id: 'passport-maker',
    nameEn: 'Passport Size Photo Sheet Maker',
    nameHi: 'पासपोर्ट साइज फोटो मेकर (Passport Photo Grid 4x6 / A4)',
    taglineEn: 'Create 6, 8, 12 or 16 passport size photos on a printable 4x6 / A4 sheet.',
    taglineHi: 'सिंगल फोटो से 6, 8, 12 या 16 पासपोर्ट फोटो की प्रिंटेबल शीट बनाएं।',
    category: 'govt',
    categoryLabelEn: 'Govt Exam & Forms',
    categoryLabelHi: 'सरकारी फॉर्म व परीक्षा',
    badge: 'Print Ready',
    iconName: 'Camera',
    shortDescEn: 'Generate multi-copy 4x6 inch or A4 photo sheets with official 3.5cm x 4.5cm dimensions and cutting borders.',
    shortDescHi: 'एक फोटो से 8 या 16 पासपोर्ट फोटो की प्रिंटेबल शीट तैयार करें। साइबर कैफे में जाकर मात्र ₹10-₹20 में प्रिंट कराएं।',
    longDescriptionEn: 'Why spend extra at a photo studio when you can create studio-quality printable passport photo sheets yourself? Upload any portrait photo, choose 6, 8, 12, or 16 copies, select 4x6 inch photo paper or standard A4, and pick a clean white or light blue background. Download a high-res 300 DPI sheet ready for direct printing.',
    longDescriptionHi: 'स्टूडियो के महंगे खर्चे से बचें! अपनी सिंगल फोटो अपलोड करें, 6, 8 या 16 फोटो की शीट बनाएं, सफेद या नीला बैकग्राउंड चुनें और 4x6 या A4 साइज प्रिंटेबल शीट डाउनलोड करें। इसे किसी भी प्रिंटर पर आसानी से प्रिंट किया जा सकता है।',
    keyFeaturesEn: [
      'Official 3.5cm x 4.5cm Indian passport standard sizing',
      'Choice of 6, 8, 12, or 16 photos per sheet',
      'Supports 4x6 inch glossy photo paper & standard A4 paper',
      'Includes thin cutting guidelines for neat scissors trimming',
      'High DPI output for crisp laboratory-grade printing'
    ],
    keyFeaturesHi: [
      'भारत सरकार के आधिकारिक 3.5cm x 4.5cm पासपोर्ट माप के अनुसार',
      'एक शीट पर 6, 8, 12 या 16 फोटो की संख्या चुनें',
      '4x6 इंच फोटो पेपर व A4 पेपर दोनों पर सपोर्ट',
      'काटने में आसानी के लिए कटिंग गाइडलाइन्स',
      'लैब क्वालिटी प्रिंटिंग हेतु 300 DPI हाई रेजोल्यूशन'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'All photo composition happens entirely inside your browser. No portrait images are saved or uploaded.',
    privacyGuaranteeHi: 'आपकी फोटो सुरक्षित है। कोई भी फोटो सर्वर पर सेव नहीं की जाती।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Portrait Photo',
        titleHi: 'अपनी फोटो अपलोड करें',
        descriptionEn: 'Select a clear front-facing portrait photo from your gallery.',
        descriptionHi: 'गैलरी से अपनी सामने देखते हुए खींची गई साफ फोटो चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Layout & Copies',
        titleHi: 'फोटो संख्या व शीट साइज चुनें',
        descriptionEn: 'Choose 6/8 copies for 4x6 paper or 12/16 copies for A4 paper.',
        descriptionHi: '4x6 पेपर हेतु 8 फोटो या A4 पेपर हेतु 16 फोटो चुनें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Generate & Print',
        titleHi: 'शीट बनाएं और प्रिंट करें',
        descriptionEn: 'Download the print-ready sheet and get it printed at any cyber cafe or color printer.',
        descriptionHi: 'प्रिंटेबल शीट डाउनलोड करें और किसी भी कैफे से प्रिंट कराएं।'
      }
    ],
    faqs: [
      {
        questionEn: 'What is the standard passport photo size in India?',
        questionHi: 'भारत में पासपोर्ट फोटो का मानक साइज क्या है?',
        answerEn: 'The official size is 35mm x 45mm (3.5cm x 4.5cm) with 70-80% face coverage on a light background. This tool adheres strictly to this format.',
        answerHi: 'आधिकारिक साइज 3.5cm x 4.5cm (35mm x 45mm) होता है, जिसमें चेहरा 70-80% भाग कवर करता है।'
      }
    ],
    seoTitle: 'Passport Size Photo Maker Online Free — 4x6 & A4 Printable Sheet | Dream Pixel Khatima',
    seoDescription: 'Create 6, 8, 12, or 16 passport size photos on a 4x6 or A4 printable sheet for free. Official 3.5cm x 4.5cm Indian passport dimensions with cutting lines.',
    keywords: ['passport size photo maker online', 'passport photo 4x6 sheet creator', 'free passport photo printable', 'passport photo khatima']
  },
  {
    id: 'govt-resizer',
    nameEn: 'Govt Job Photo & Sign Resizer',
    nameHi: 'सरकारी फॉर्म फोटो व साइन रीसाइजर (SSC, UPSC, UKSSSC)',
    taglineEn: 'Auto resize photo & signature for SSC, UPSC, UKSSSC, Police & NTA exams.',
    taglineHi: 'SSC, UPSC, पुलिस भर्ती हेतु निर्धारित 20KB-50KB व 10KB-20KB साइन रीसाइज।',
    category: 'govt',
    categoryLabelEn: 'Govt Exam & Forms',
    categoryLabelHi: 'सरकारी फॉर्म व परीक्षा',
    badge: 'Exam Form 100%',
    iconName: 'FileBadge',
    shortDescEn: 'One-click exact pixel & KB resizing for SSC (20-50KB), UPSC, UKSSSC, and Police recruitment forms with zero rejection.',
    shortDescHi: 'एसएससी, यूपीएससी व उत्तराखंड पुलिस भर्ती हेतु फोटो को 20-50KB व सिग्नेचर को 10-20KB में तुरंत रीसाइज करें।',
    longDescriptionEn: 'Eliminate government form rejection headaches! Most online exam forms (SSC CGL/CHSL/MTS, UPSC Civil Services/NDA, UKSSSC, Uttarakhand Police, IBPS Banking, Railway RRB) have strict pixel dimensions and file size limits (Photo: 20KB-50KB, 200x230px | Signature: 10KB-20KB, 140x60px). This tool automatically applies the exact aspect ratio, pixel boundaries, and compression presets.',
    longDescriptionHi: 'सरकारी नौकरी का फॉर्म भरते समय सबसे बड़ी परेशानी फोटो और साइन के रिजेक्शन की होती है। एसएससी, यूपीएससी, उत्तराखंड पुलिस और बैंक भर्ती के लिए फोटो (20KB-50KB) और सिग्नेचर (10KB-20KB) के तय नियम होते हैं। यह टूल एक क्लिक में आपकी फोटो और साइन को 100% सही नाप में तैयार करता है।',
    keyFeaturesEn: [
      'Pre-configured presets for SSC, UPSC, UKSSSC, IBPS, and Police',
      'Exact pixel dimensions (Photo: 200x230px | Sign: 140x60px)',
      'Strict file size limiter ensuring 100% portal acceptance',
      'Date of Photo (DOP) and Candidate Name overlay support',
      'Instant preview with dimension verification check'
    ],
    keyFeaturesHi: [
      'SSC, UPSC, UKSSSC, पुलिस भर्ती के लिए रेडीमेड प्रीसेट',
      'एक्यूरेट पिक्सल साइज (फोटो 200x230px | साइन 140x60px)',
      'फाइल साइज 20KB-50KB और 10KB-20KB की सीमा में फिक्स',
      'फोटो पर नाम और तारीख (DOP) लिखने का विकल्प',
      'अपलोड रिजेक्शन का 0% खतरा'
    ],
    supportedFormatsEn: 'JPG, JPEG',
    supportedFormatsHi: 'जेपीजी, जेपीईजी',
    privacyGuaranteeEn: '100% confidential. No sensitive biometric or signature images are logged or uploaded.',
    privacyGuaranteeHi: 'आपका सिग्नेचर और फोटो पूर्णतः गोपनीय हैं। कोई सर्वर स्टोरेज नहीं है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Choose Target (Photo or Signature)',
        titleHi: 'फोटो या सिग्नेचर चुनें',
        descriptionEn: 'Select whether you are resizing a Candidate Photograph or Signature.',
        descriptionHi: 'चुनें कि आपको फोटो रीसाइज करना है या हस्ताक्षर (साइन)।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Exam Preset',
        titleHi: 'परीक्षा प्रीसेट चुनें',
        descriptionEn: 'Pick SSC (20-50KB), UPSC, UKSSSC, or Custom dimensions.',
        descriptionHi: 'SSC, UPSC या UKSSSC में से अपना एग्जाम चुनें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Auto-Resize & Download',
        titleHi: 'रीसाइज करें और डाउनलोड करें',
        descriptionEn: 'Get perfectly sized, zero-error image ready to upload on the exam portal.',
        descriptionHi: 'तुरंत सही साइज में फाइल डाउनलोड कर फॉर्म में अपलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'What are the photo and signature specifications for SSC exams?',
        questionHi: 'एसएससी परीक्षा के लिए फोटो और साइन का क्या साइज चाहिए?',
        answerEn: 'For SSC: Photograph must be JPEG between 20 KB to 50 KB (approx 3.5 cm width x 4.5 cm height / 200x230 px). Signature must be between 10 KB to 20 KB (approx 4.0 cm width x 2.0 cm height / 140x60 px).',
        answerHi: 'एसएससी हेतु फोटो 20KB से 50KB (200x230px) और सिग्नेचर 10KB से 20KB (140x60px) जेपीजी फॉर्मेट में होना आवश्यक है।'
      }
    ],
    seoTitle: 'Govt Job Photo & Signature Resizer Online — SSC, UPSC, UKSSSC | Dream Pixel Khatima',
    seoDescription: 'Auto resize photo to 20-50KB and signature to 10-20KB for SSC, UPSC, UKSSSC, Uttarakhand Police, and NTA forms without rejection.',
    keywords: ['ssc photo resizer online', 'signature resizer 10 to 20 kb', 'govt job photo size converter', 'uksssc photo signature resizer']
  },
  {
    id: 'doc-scanner-fx',
    nameEn: 'Document Scanner & Contrast Enhancer',
    nameHi: 'डॉक्यूमेंट स्कैनर व B&W एनहांसर (Sharp Photocopy FX)',
    taglineEn: 'Convert mobile camera photos of pages into sharp photocopier B&W scans.',
    taglineHi: 'मोबाइल से खींची फोटो को साफ फोटोकॉपी व स्कैनर स्टाइल में बदलें।',
    category: 'image',
    categoryLabelEn: 'Image & Photo',
    categoryLabelHi: 'फोटो एवं कंप्रेस',
    badge: 'Sharp B&W',
    iconName: 'Sliders',
    shortDescEn: 'Remove paper shadows, background yellowing, and creases from mobile camera snapshots.',
    shortDescHi: 'मोबाइल कैमरे से खींची किताबों या फॉर्म की फोटो में से परछाईं और पीलापन हटाकर साफ सफेद स्कैन बनाएं।',
    longDescriptionEn: 'When taking photos of book pages, marksheet photocopies, or hand-filled forms with a phone, poor room lighting and shadows often cause portal rejection. This tool applies intelligent binarization and adaptive contrast filters to clean the background into pristine white while making handwritten or printed text ultra-sharp black.',
    longDescriptionHi: 'जब आप फोन से किसी फॉर्म या मार्कशीट की फोटो खींचते हैं तो परछाईं और पीलापन आ जाता है। यह स्कैनर टूल बैकग्राउंड को साफ सफेद और टेक्स्ट को गहरा काला बनाकर असली फोटोकॉपी मशीन जैसा रिजल्ट देता है।',
    keyFeaturesEn: [
      'Black & White Photocopy filter with threshold slider',
      'High-contrast Grayscale enhancement for stamped documents',
      'Shadow and yellowish tint removal algorithm',
      'Magic Color filter preserving official colored seals and stamps',
      'Instant download in crisp, printable format'
    ],
    keyFeaturesHi: [
      'ब्लैक एंड व्हाइट फोटोकॉपी फिल्टर व एडजस्टेबल थ्रेसहोल्ड',
      'सरकारी मुहर और स्टांप को स्पष्ट दिखाने वाला ग्रेस्केल मोड',
      'परछाईं और पीलेपन को पूरी तरह साफ करने की तकनीक',
      'मैजिक कलर फिल्टर जो रंगीन मुहर को सुरक्षित रखता है',
      'साफ-सुथरा प्रिंटेबल आउटपुट तुरंत डाउनलोड'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'Real-time HTML5 pixel manipulation in client browser. Zero cloud logging.',
    privacyGuaranteeHi: 'सीधे आपके ब्राउज़र में पिक्सल क्लीनिंग। कोई क्लाउड सर्वर शामिल नहीं है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Phone Photo',
        titleHi: 'डॉक्यूमेंट की फोटो अपलोड करें',
        descriptionEn: 'Select any phone picture of a document, bill, or marksheet.',
        descriptionHi: 'फोन से खींची गई किसी भी पेज या फॉर्म की फोटो चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Filter & Threshold',
        titleHi: 'फिल्टर व कंट्रास्ट सेट करें',
        descriptionEn: 'Choose B&W Scan, Grayscale, or Magic Color and adjust sharpness.',
        descriptionHi: 'B&W स्कैन या ग्रेस्केल चुनें और स्लाइडर से सफाई एडजस्ट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Export Enhanced Scan',
        titleHi: 'साफ स्कैन डाउनलोड करें',
        descriptionEn: 'Download the clean document ready for printing or official upload.',
        descriptionHi: 'बिल्कुल साफ स्कैन डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How does this tool remove shadows from photographed pages?',
        questionHi: 'यह टूल फोटो में से परछाईं कैसे हटाता है?',
        answerEn: 'It analyzes the luminosity of each pixel, elevating gray/shadow pixels above a threshold to pure white (#ffffff) while darkening ink and text pixels.',
        answerHi: 'यह बैकग्राउंड के हल्के ग्रे और पीले शेड को सफेद कर देता है और लिखावट को गहरा काला कर देता है।'
      }
    ],
    seoTitle: 'Document Scanner Online Free — Convert Camera Photo to B&W Photocopy | Dream Pixel Khatima',
    seoDescription: 'Convert phone photos of documents and bills into clean black & white scans. Remove shadows and yellow tint online for free.',
    keywords: ['document scanner online free', 'photo to b&w scan converter', 'clean document photo online', 'photocopy filter tool']
  },
  {
    id: 'pdf-split',
    nameEn: 'PDF Page Extractor & Splitter',
    nameHi: 'पीडीएफ पेज निकालें / स्प्लिट करें (Extract PDF Pages)',
    taglineEn: 'Extract specific pages from a large PDF document into a new PDF.',
    taglineHi: 'बड़ी पीडीएफ से मनचाहे पेज (जैसे पेज 1, 3 या 5-10) अलग करके नई पीडीएफ बनाएं।',
    category: 'pdf',
    categoryLabelEn: 'PDF Tools',
    categoryLabelHi: 'पीडीएफ टूल्स',
    badge: 'Splitter',
    iconName: 'Scissors',
    shortDescEn: 'Extract individual pages or custom ranges (e.g. 1, 3, 5-8) from huge PDFs in one click.',
    shortDescHi: '50 या 100 पेज की बड़ी पीडीएफ से सिर्फ जरूरी पेज अलग करके नई छोटी पीडीएफ फाइल बनाएं।',
    longDescriptionEn: 'Need only page 1 and page 4 from a 100-page bank statement or government gazette notification? Our PDF Splitter lets you isolate exact single pages or custom page ranges into a separate, lightweight PDF without altering the original file.',
    longDescriptionHi: 'अगर आपको 50 पेज के डॉक्यूमेंट में से सिर्फ पहला या तीसरा पेज चाहिए, तो यह टूल सिर्फ उन्हीं पेजों को अलग करके एक नई हल्की पीडीएफ फाइल बना देता है। ओरिजिनल फाइल बिल्कुल सुरक्षित रहती है।',
    keyFeaturesEn: [
      'Custom page range input (e.g. "1, 3, 5-8")',
      'Extract single pages or multiple segments',
      'Drastically reduces file size by discarding unwanted pages',
      '100% private in-browser extraction via WebAssembly',
      'Keeps original vector text crisp and searchable'
    ],
    keyFeaturesHi: [
      'मनचाहा पेज नंबर (जैसे "1, 3, 5-8") डालकर निकालने की सुविधा',
      'अनावश्यक पेज हटाकर फाइल साइज काफी कम हो जाता है',
      '100% सुरक्षित और प्राइवेट',
      'टेक्स्ट की सर्च करने योग्य क्वालिटी सुरक्षित रहती है',
      'एक क्लिक में डाउनलोड'
    ],
    supportedFormatsEn: 'PDF (.pdf)',
    supportedFormatsHi: 'पीडीएफ (.pdf)',
    privacyGuaranteeEn: 'Page manipulation happens strictly inside your local browser memory.',
    privacyGuaranteeHi: 'पेज अलग करने का कार्य सीधे आपके स्थानीय ब्राउज़र में होता है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Source PDF',
        titleHi: 'बड़ी पीडीएफ फाइल अपलोड करें',
        descriptionEn: 'Select any multi-page PDF document.',
        descriptionHi: 'जिस पीडीएफ से पेज अलग करने हैं उसे चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Enter Page Numbers',
        titleHi: 'पेज नंबर दर्ज करें',
        descriptionEn: 'Specify page numbers or ranges (e.g. "1, 2, 5-7").',
        descriptionHi: 'जो पेज चाहिए उनके नंबर लिखें (जैसे: "1, 3, 5")।'
      },
      {
        stepNumber: 3,
        titleEn: 'Extract & Download',
        titleHi: 'अलग करें व डाउनलोड करें',
        descriptionEn: 'Click Extract Pages to generate your new targeted PDF.',
        descriptionHi: '"Extract Pages" दबाएं और नई फाइल डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'How do I specify multiple pages to split?',
        questionHi: 'कई पेज कैसे अलग करें?',
        answerEn: 'You can write comma-separated numbers or ranges. For example, typing "1, 3, 5-8" will extract pages 1, 3, 5, 6, 7, and 8.',
        answerHi: 'आप कॉमा लगाकर या रेंज लिख सकते हैं, जैसे "1, 3, 5-8" लिखने पर पेज 1, 3, 5, 6, 7 और 8 की अलग पीडीएफ बन जाएगी।'
      }
    ],
    seoTitle: 'Split PDF Online Free — Extract Specific PDF Pages | Dream Pixel Khatima',
    seoDescription: 'Extract specific pages or page ranges from any PDF online for free. Fast, secure, and private in-browser PDF splitter.',
    keywords: ['split pdf online free', 'extract pages from pdf', 'pdf page separator', 'split pdf khatima']
  },
  {
    id: 'format-converter',
    nameEn: 'Image Format Converter (JPG/PNG/WEBP)',
    nameHi: 'इमेज फॉर्मेट कनवर्टर (PNG ⇄ JPG ⇄ WEBP)',
    taglineEn: 'Change image format seamlessly between JPG, PNG, WEBP and SVG instantly.',
    taglineHi: 'पीएनजी, जेपीजी और वेबपी फॉर्मेट में बिना किसी रुकावट के तुरंत बदलें।',
    category: 'utility',
    categoryLabelEn: 'Smart Utilities & QR',
    categoryLabelHi: 'क्यूआर व कनवर्टर',
    badge: 'Instant Convert',
    iconName: 'RefreshCw',
    shortDescEn: 'Convert PNG to JPG, WEBP to PNG, or JPG to WEBP with transparent background handling.',
    shortDescHi: 'पीएनजी को जेपीजी में, वेबपी को पीएनजी में या किसी भी इमेज को मनचाहे फॉर्मेट में बदलें।',
    longDescriptionEn: 'Different government portals and websites require specific file formats (some require only JPG, while graphic designers need PNG or modern WEBP). Our universal image converter transforms any image format instantly with automatic background filling for transparent PNGs when converting to JPEG.',
    longDescriptionHi: 'अलग-अलग वेबसाइट और फॉर्म अलग-अलग फॉर्मेट (जैसे सिर्फ JPG या PNG) मांगते हैं। यह टूल किसी भी फोटो को सेकंडों में आपके मनचाहे फॉर्मेट में बदल देता है।',
    keyFeaturesEn: [
      'Supports JPG, PNG, and modern high-efficiency WEBP',
      'Auto-fills white background for transparent PNGs converted to JPG',
      'Maintains maximum 95%+ image clarity',
      'No file size restrictions or account signup required',
      'Instant conversion in less than half a second'
    ],
    keyFeaturesHi: [
      'JPG, PNG और आधुनिक WEBP फॉर्मेट का पूरा सपोर्ट',
      'पीएनजी को जेपीजी बनाते समय बैकग्राउंड को ऑटोमैटिक सफेद करता है',
      '95%+ से अधिक क्रिस्टल क्लियर क्वालिटी सुरक्षित',
      'बिना किसी रजिस्ट्रेशन या लिमिट के मुफ्त',
      'आधे सेकंड से भी कम समय में तैयार'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP, BMP, GIF',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: 'Conversion is executed via client-side HTML5 canvas. No files uploaded to servers.',
    privacyGuaranteeHi: 'सीधे आपके ब्राउज़र में कन्वर्ट होता है। कोई फाइल बाहर नहीं जाती।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Image',
        titleHi: 'फोटो अपलोड करें',
        descriptionEn: 'Choose any image file from your device.',
        descriptionHi: 'अपने डिवाइस से कोई भी इमेज फाइल चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Target Format',
        titleHi: 'नया फॉर्मेट चुनें',
        descriptionEn: 'Pick JPG, PNG, or WEBP.',
        descriptionHi: 'JPG, PNG या WEBP में से चुनें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Convert & Download',
        titleHi: 'कन्वर्ट करें व डाउनलोड करें',
        descriptionEn: 'Click Convert and save your new file format.',
        descriptionHi: '"कन्वर्ट" दबाएं और नई फाइल सेव करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Why do govt portals reject WEBP format photos?',
        questionHi: 'सरकारी पोर्टल WEBP फॉर्मेट क्यों नहीं लेते?',
        answerEn: 'Many older government servers only accept standard .jpg or .jpeg files. This tool converts modern WEBP downloads into standard JPG in one click.',
        answerHi: 'अधिकांश सरकारी पोर्टल केवल .jpg या .jpeg फाइल स्वीकार करते हैं। यह टूल WEBP फोटो को तुरंत मान्य JPG में बदल देता है।'
      }
    ],
    seoTitle: 'Image Format Converter Free — PNG to JPG, WEBP to PNG | Dream Pixel Khatima',
    seoDescription: 'Convert PNG to JPG, JPG to PNG, and WEBP to JPG online for free. Instant in-browser converter with high clarity and zero watermark.',
    keywords: ['png to jpg converter free', 'webp to png online', 'image format changer', 'convert picture format']
  },
  {
    id: 'qr-generator',
    nameEn: 'Instant UPI & URL QR Code Generator',
    nameHi: 'UPI पेमेंट व लिंक QR कोड जनरेटर (Custom QR Maker)',
    taglineEn: 'Generate printable QR codes for your UPI ID, phone number, website link or text.',
    taglineHi: 'अपनी UPI आईडी, व्हाट्सएप या वेबसाइट के लिए हाई-क्वालिटी प्रिंटेबल QR कोड बनाएं।',
    category: 'utility',
    categoryLabelEn: 'Smart Utilities & QR',
    categoryLabelHi: 'क्यूआर व कनवर्टर',
    badge: 'Custom QR',
    iconName: 'QrCode',
    shortDescEn: 'Create custom QR codes for GPay, PhonePe, Paytm, WhatsApp direct chat, or websites with instant PNG export.',
    shortDescHi: 'Google Pay, PhonePe, Paytm के लिए पेमेंट QR या व्हाट्सएप डायरेक्ट मैसेज का QR कोड बनाएं और प्रिंट करें।',
    longDescriptionEn: 'Generate crisp, professional vector and raster QR codes for your business, shop counter, or personal use. Create UPI Payment QR codes with custom payee names and fixed amounts (works seamlessly across Google Pay, PhonePe, Paytm, BHIM, and Cred), WhatsApp direct chat links, or website URLs with instant high-resolution PNG download.',
    longDescriptionHi: 'अपनी दुकान के काउंटर, विजिटिंग कार्ड या सोशल मीडिया के लिए प्रोफेशनल QR कोड बनाएं। Google Pay, PhonePe, Paytm, BHIM के लिए यूपीआई पेमेंट QR (फिक्स अमाउंट सहित), व्हाट्सएप डायरेक्ट चैट QR या वेबसाइट QR बनाकर हाई-रेजोल्यूशन PNG में तुरंत डाउनलोड करें।',
    keyFeaturesEn: [
      'UPI Payment QR with payee name and optional fixed amount',
      'Compatible with all UPI apps: GPay, PhonePe, Paytm, BHIM, Amazon Pay',
      'WhatsApp Click-to-Chat QR generator with pre-filled message',
      'Website URL and custom Wi-Fi / text QR support',
      'High-resolution PNG download with generous white quiet-zone border'
    ],
    keyFeaturesHi: [
      'दुकानदार का नाम और फिक्स अमाउंट सहित UPI पेमेंट QR',
      'सभी प्रमुख ऐप्स (GPay, PhonePe, Paytm, BHIM) पर 100% काम करता है',
      'व्हाट्सएप डायरेक्ट चैट QR (पहले से लिखा मैसेज)',
      'वेबसाइट लिंक और प्लेन टेक्स्ट QR सपोर्ट',
      'दुकान पर लगाने हेतु प्रिंटेबल हाई क्वालिटी PNG डाउनलोड'
    ],
    supportedFormatsEn: 'PNG, SVG',
    supportedFormatsHi: 'पीएनजी, एसवीजी',
    privacyGuaranteeEn: 'Generated strictly on your local device via client-side SVG rendering.',
    privacyGuaranteeHi: 'सीधे आपके फोन में रेंडर होता है। आपका यूपीआई डाटा सुरक्षित रहता है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Choose QR Type',
        titleHi: 'QR कोड का प्रकार चुनें',
        descriptionEn: 'Select UPI Payment, Website URL, WhatsApp Chat, or Plain Text.',
        descriptionHi: 'UPI पेमेंट, वेबसाइट लिंक या व्हाट्सएप चैट में से चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Enter Details',
        titleHi: 'अपनी जानकारी दर्ज करें',
        descriptionEn: 'Enter your UPI ID (e.g. 7830842056@okbizaxis), Payee Name, or link.',
        descriptionHi: 'अपनी UPI आईडी, नाम या वेबसाइट लिंक लिखें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Generate & Download PNG',
        titleHi: 'QR कोड डाउनलोड करें',
        descriptionEn: 'Download the printable high-resolution QR image ready for stickers or frames.',
        descriptionHi: 'दुकान या कार्ड पर लगाने हेतु हाई क्वालिटी QR कोड डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Will this UPI QR code work on all banking apps?',
        questionHi: 'क्या यह UPI QR कोड सभी ऐप्स पर काम करेगा?',
        answerEn: 'Yes! It adheres strictly to the NPCI (National Payments Corporation of India) UPI QR specification, working seamlessly on Google Pay, PhonePe, Paytm, BHIM, Cred, and all bank apps.',
        answerHi: 'जी हाँ! यह NPCI के आधिकारिक मानकों के अनुसार बनता है और Google Pay, PhonePe, Paytm, BHIM व सभी बैंकिंग ऐप्स पर काम करता है।'
      }
    ],
    seoTitle: 'Free UPI & URL QR Code Generator Online — GPay, PhonePe, Paytm | Dream Pixel Khatima',
    seoDescription: 'Generate custom UPI Payment QR codes with amount and payee name, WhatsApp chat QR, and Website QR codes for free. High-resolution PNG download.',
    keywords: ['upi qr code generator free', 'phonepe gpay qr code maker', 'custom qr code generator khatima', 'whatsapp qr code online']
  },
  {
    id: 'ai-passport-photo',
    nameEn: 'AI Passport Photo Maker & Studio Sheet',
    nameHi: 'एआई पासपोर्ट फोटो मेकर (AI Passport Photo Studio)',
    taglineEn: 'Generate studio-grade passport photos with AI background replacement, smart framing & 4x6/A4 print sheets.',
    taglineHi: 'एआई बैकग्राउंड रिप्लेसमेंट, फेस अलाइनमेंट व 4x6/A4 प्रिंटेबल शीट के साथ स्टूडियो जैसी पासपोर्ट फोटो बनाएं।',
    category: 'govt',
    categoryLabelEn: 'Govt Exam & Forms',
    categoryLabelHi: 'सरकारी फॉर्म व परीक्षा',
    badge: 'AI Studio Pro',
    iconName: 'Camera',
    shortDescEn: 'Turn any smartphone portrait into studio-grade passport photos with clean white/blue background, smart crop, DOP stamp, and printable 8/16 photo sheets.',
    shortDescHi: 'मोबाइल की किसी भी फोटो से 1-क्लिक में साफ सफेद/नीले बैकग्राउंड, फेस सेंटरिंग, नाम-तारीख (DOP) और 8/16 फोटो की प्रिंटेबल शीट तैयार करें।',
    longDescriptionEn: 'Our AI Passport Photo Studio provides studio-quality photo processing directly in your browser. Upload any regular selfie or camera portrait to instantly isolate and change backgrounds (Pure White, Studio Blue, Soft Gray, or Red), adjust lighting and contrast, add Name & Date of Photo (DOP) banner as mandated by SSC, UPSC, and Police exams, and generate high-resolution 300 DPI 4x6 inch or A4 multi-photo sheets ready for instant printing.',
    longDescriptionHi: 'हमारा एआई पासपोर्ट फोटो स्टूडियो बिना किसी महंगे सॉफ्टवेयर के आपको अपने फोन से स्टूडियो जैसी पासपोर्ट फोटो बनाने की सुविधा देता है। बैकग्राउंड को तुरंत सफेद, नीला या हल्का ग्रे करें, लाइटिंग और ब्राइटनेस ठीक करें, सरकारी भर्ती फॉर्म के लिए नाम व तारीख (DOP) स्ट्रिप जोड़ें, और 4x6 या A4 साइज प्रिंटेबल शीट जनरेट कर तुरंत डाउनलोड करें।',
    keyFeaturesEn: [
      'Smart Background Isolator (Pure White, Studio Blue, Neutral Gray, Red)',
      'Smart Face Framing, Zoom, & Pan positioning controls',
      'Name & Date of Photo (DOP) official banner overlay for exam forms',
      '4x6 Paper (6/8 photos) and A4 Paper (12/16/32 photos) grid generation',
      'Fine-tune brightness, contrast, and subtle portrait smoothing',
      '300 DPI High-Resolution PNG & Instant PDF Print Sheet download'
    ],
    keyFeaturesHi: [
      'स्मार्ट बैकग्राउंड चेंजर (सफेद, नीला, ग्रे या लाल रंग)',
      'फेस सेंटरिंग, जूम और पोजीशन एडजस्ट करने के कंट्रोल्स',
      'एसएससी व पुलिस परीक्षा हेतु नाम और फोटो की तारीख (DOP) बैनर',
      '4x6 इंच फोटो पेपर (8 फोटो) व A4 पेपर (16/32 फोटो) ग्रिड',
      'चेहरे की चमक, कंट्रास्ट और क्लैरिटी ट्यूनिंग',
      '300 DPI हाई रेजोल्यूशन फोटो व प्रिंटेबल पीडीएफ शीट'
    ],
    supportedFormatsEn: 'JPG, PNG, WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, वेबपी',
    privacyGuaranteeEn: '100% private in-browser HTML5 Canvas processing. Your portrait is never sent to external servers.',
    privacyGuaranteeHi: 'पूरी प्रोसेसिंग आपके मोबाइल/पीसी के ब्राउज़र में होती है। आपकी फोटो बिल्कुल सुरक्षित है।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Portrait Photo',
        titleHi: 'अपनी फोटो अपलोड करें',
        descriptionEn: 'Select any clear front-facing portrait or selfie from your device.',
        descriptionHi: 'अपने फोन या कंप्यूटर से सामने देखते हुए खींची गई फोटो चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Set Background, DOP & Framing',
        titleHi: 'बैकग्राउंड, DOP व फ्रेमिंग चुनें',
        descriptionEn: 'Select background color (White/Blue), adjust zoom, and enter Name/Date if required.',
        descriptionHi: 'बैकग्राउंड कलर चुनें, जूम सेट करें और आवश्यकतानुसार नाम व तारीख डालें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Generate Sheet & Download',
        titleHi: 'शीट बनाएं व डाउनलोड करें',
        descriptionEn: 'Download single HD passport photo or full 8/16-photo printable sheet in PNG or PDF.',
        descriptionHi: 'सिंगल फोटो या पूरी 8/16 फोटो की शीट PNG या PDF में डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Which background color is best for Indian government job forms?',
        questionHi: 'सरकारी नौकरी फॉर्म के लिए कौन सा बैकग्राउंड सही रहता है?',
        answerEn: 'Most government portals (SSC, UPSC, NTA, UKSSSC, Police) mandate a pure white or very light background with 70-80% face coverage. This tool automatically defaults to the compliant pure white background.',
        answerHi: 'अधिकांश सरकारी परीक्षाओं (SSC, UPSC, UKSSSC, पुलिस) में सादा सफेद या बहुत हल्का बैकग्राउंड मान्य होता है।'
      },
      {
        questionEn: 'How can I print the generated 4x6 photo sheet at a local shop?',
        questionHi: 'तैयार 4x6 शीट को दुकान पर कैसे प्रिंट कराएं?',
        answerEn: 'Simply save the 4x6 PNG or PDF sheet, send it to your local photo lab or cyber cafe via WhatsApp or USB, and ask for a 4x6 inch glossy photo print (which usually costs only ₹10 to ₹20).',
        answerHi: 'शीट को डाउनलोड करके अपने नजदीकी फोटो स्टूडियो या साइबर कैफे में मात्र ₹10-₹20 में 4x6 ग्लॉसी फोटो पेपर पर प्रिंट करवा सकते हैं।'
      }
    ],
    seoTitle: 'AI Passport Photo Maker Online Free — Background Changer & Print Sheet | Dream Pixel Khatima',
    seoDescription: 'Create professional passport size photos with AI background changer (white/blue), DOP name stamp, and 4x6 / A4 printable photo grid online for free.',
    keywords: ['ai passport photo maker free', 'passport photo background changer online', 'passport photo with dop name stamp', '4x6 passport photo sheet generator']
  },
  {
    id: 'pro-file-converter',
    nameEn: 'Pro Universal File Converter (PDF, Image, Doc)',
    nameHi: 'प्रो फाइल कनवर्टर (Universal File Converter)',
    taglineEn: 'Convert PDFs to images, images to PDFs, TXT to PDF, and format changes with multi-file batch export.',
    taglineHi: 'पीडीएफ से इमेज, इमेज से पीडीएफ, टेक्स्ट से पीडीएफ और सभी इमेज फॉर्मेट्स को आसानी से कन्वर्ट करें।',
    category: 'utility',
    categoryLabelEn: 'Smart Utilities & QR',
    categoryLabelHi: 'क्यूआर व कनवर्टर',
    badge: 'Universal Pro',
    iconName: 'RefreshCw',
    shortDescEn: 'All-in-one file converter: PDF to JPG/PNG pages, Image format transformer, TXT to formatted PDF, and CSV/Table to PDF generator.',
    shortDescHi: 'ऑल-इन-वन कनवर्टर: पीडीएफ के सभी पेजों को फोटो बनाएं, टेक्स्ट से सुंदर पीडीएफ तैयार करें और किसी भी इमेज का फॉर्मेट तुरंत बदलें।',
    longDescriptionEn: 'Pro Universal File Converter handles every common document and image conversion requirement without requiring complex software. Extract high-resolution JPG or PNG pages from multi-page PDFs, convert written text, notes, or essays into clean PDF documents with custom font sizes, convert modern WEBP/SVG images to universally accepted JPG/PNG, and export CSV data as clean printable tables.',
    longDescriptionHi: 'प्रो यूनिवर्सल फाइल कनवर्टर आपके सभी फाइल कन्वर्जन को आसान बनाता है। पीडीएफ के सभी पन्नों को अलग-अलग हाई-रेजोल्यूशन इमेज में निकालें, सादे टेक्स्ट या नोट्स से सुंदर A4 पीडीएफ बनाएं, और किसी भी इमेज फॉर्मेट (WEBP, PNG, JPG, SVG) को एक-दूसरे में बिना क्वालिटी नुकसान के बदलें।',
    keyFeaturesEn: [
      'PDF to High-Resolution JPG / PNG page extractor',
      'Text / Notes to formatted A4 PDF creator with custom margins',
      'Universal Image Converter (WEBP to JPG, PNG to JPG, SVG to PNG, JPG to WEBP)',
      'CSV / Spreadsheet table data to formatted PDF generator',
      'Batch conversion support with one-click individual & multi downloads',
      'Zero quality degradation and 100% browser-side privacy'
    ],
    keyFeaturesHi: [
      'पीडीएफ पेजों को हाई क्वालिटी JPG / PNG फोटो में अलग करने की सुविधा',
      'टेक्स्ट व नोट्स को सुंदर A4 पीडीएफ फाइल में बदलने का टूल',
      'यूनिवर्सल इमेज कनवर्टर (WEBP से JPG, PNG से JPG, SVG से PNG)',
      'CSV टेबल डाटा से सुंदर प्रिंटेबल पीडीएफ टेबल बनाएं',
      'एक साथ कई फाइलों को कन्वर्ट करने का सपोर्ट',
      '100% सुरक्षित और बिना क्वालिटी लॉस के तुरंत कन्वर्जन'
    ],
    supportedFormatsEn: 'PDF, JPG, PNG, WEBP, SVG, TXT, CSV',
    supportedFormatsHi: 'पीडीएफ, जेपीजी, पीएनजी, वेबपी, एसवीजी, टीएक्सटी, सीएसवी',
    privacyGuaranteeEn: 'All conversions happen strictly on your device via client-side Web APIs and PDF engines. No files are uploaded to any server.',
    privacyGuaranteeHi: 'सभी कन्वर्जन सीधे आपके डिवाइस में होते हैं। आपकी कोई भी फाइल किसी सर्वर पर अपलोड नहीं होती।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Choose Conversion Mode',
        titleHi: 'कन्वर्जन मोड चुनें',
        descriptionEn: 'Select PDF to Images, Text to PDF, Universal Image Converter, or CSV to PDF Table.',
        descriptionHi: 'पीडीएफ से इमेज, टेक्स्ट से पीडीएफ या इमेज फॉर्मेट कनवर्टर में से चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Upload File or Input Text',
        titleHi: 'फाइल चुनें या टेक्स्ट लिखें',
        descriptionEn: 'Upload your source document/image or paste your notes/data.',
        descriptionHi: 'अपनी फाइल चुनें या जो टेक्स्ट बदलना है उसे पेस्ट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Convert & Download',
        titleHi: 'कन्वर्ट करें व डाउनलोड करें',
        descriptionEn: 'Download the converted files in your desired format instantly.',
        descriptionHi: 'कन्वर्ट की गई फाइल तुरंत डाउनलोड करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Can I extract all pages of a 10-page PDF into separate JPG photos?',
        questionHi: 'क्या 10 पेज की पीडीएफ से सभी पेजों को अलग-अलग फोटो में निकाला जा सकता है?',
        answerEn: 'Yes! The PDF to Image tool renders each page at high DPI on canvas and lets you download individual page images or all pages in one click.',
        answerHi: 'जी हाँ! यह टूल पीडीएफ के सभी पेजों को हाई क्वालिटी फोटो में रेंडर करके डाउनलोड की सुविधा देता है।'
      },
      {
        questionEn: 'How to convert WEBP images downloaded from internet to JPG for govt forms?',
        questionHi: 'इंटरनेट से डाउनलोड WEBP फोटो को फॉर्म के लिए JPG में कैसे बदलें?',
        answerEn: 'Select Universal Image Converter, upload the WEBP file, choose Target Format as JPG, and click Convert. It will export a standard .jpg file accepted by all websites.',
        answerHi: 'इमेज कनवर्टर में WEBP फाइल अपलोड करें, JPG चुनें और कन्वर्ट दबाएं। तुरंत मान्य JPG फाइल मिल जाएगी।'
      }
    ],
    seoTitle: 'Pro Universal File Converter Online Free — PDF to JPG, Text to PDF, Image Format | Dream Pixel',
    seoDescription: 'Convert PDF to JPG, Text to PDF, WEBP to JPG, PNG to JPG, and CSV to PDF online for free. Fast batch conversion with zero watermark.',
    keywords: ['pro file converter online', 'pdf to jpg converter free', 'text to pdf maker online', 'webp to jpg converter free', 'universal file converter khatima']
  },
  {
    id: 'pro-id-card-printer',
    nameEn: 'Pro ID Card Printer & Smart PVC Sheet Maker',
    nameHi: 'प्रो आईडी कार्ड प्रिंटर (Smart PVC ID Card Maker)',
    taglineEn: 'Align Front & Back of Aadhaar, PAN, Voter & Ayushman cards with exact CR80 dimensions on 4x6 & A4 sheets.',
    taglineHi: 'आधार, पैन, वोटर व आयुष्मान कार्ड के दोनों हिस्सों को असली 85.6x54mm PVC कार्ड साइज में 4x6 व A4 शीट पर सेट करें।',
    category: 'govt',
    categoryLabelEn: 'Govt Exam & Forms',
    categoryLabelHi: 'सरकारी फॉर्म व परीक्षा',
    badge: 'CR80 HD PVC',
    iconName: 'CreditCard',
    shortDescEn: 'Smart layout generator for PVC ID Cards (Aadhaar, PAN, Voter, Ayushman, Student ID). Creates exact 85.6mm x 54mm dual-sided print sheets with cutting crop marks.',
    shortDescHi: 'स्मार्ट पीवीसी कार्ड मेकर: आधार, पैन, वोटर व आयुष्मान कार्ड के आगे-पीछे भाग को असली क्रेडिट कार्ड साइज में सेट कर 4x6 या A4 प्रिंटेबल शीट बनाएं।',
    longDescriptionEn: 'The Pro ID Card Printer & Smart PVC Sheet Maker formats identity documents into standard CR80 credit card specifications (85.6mm x 53.98mm / 3.375" x 2.125" with rounded corner guides). Upload the Front and Back sides of any Aadhaar Card, PAN Card, Voter ID (EPIC), Ayushman Golden Card, Driving License, or Student/Staff ID. The tool automatically applies a PVC Thermal Print Sharpening filter to prevent dull or blurry plastic lamination prints, aligns cutting crop marks, and exports print-ready sheets for 4x6 photo paper or full A4 sheets.',
    longDescriptionHi: 'प्रो आईडी कार्ड प्रिंटर आपके पहचान पत्रों को अंतरराष्ट्रीय मानक CR80 क्रेडिट कार्ड साइज (85.6mm x 54mm) में परफेक्ट अलाइन करता है। आधार, पैन, वोटर, आयुष्मान या स्कूल आईडी के आगे और पीछे के हिस्से को अपलोड करें। यह टूल पीवीसी लैमिनेशन में धुंधलापन रोकने के लिए एचडी शार्पनेस फिल्टर लगाता है, कटिंग मार्क देता है और 4x6 या A4 शीट पर प्रिंट के लिए तैयार करता है।',
    keyFeaturesEn: [
      'Standard CR80 Credit Card dimensions (85.6mm x 53.98mm) at 300 DPI',
      'Dual-Side Front & Back automatic alignment and spacing',
      'Preset layouts for Aadhaar, PAN, Voter ID, Ayushman Card, and Driving License',
      'Choice of 4x6 inch Glossy Sheet (Single Card Front+Back) or A4 Sheet (Multi-card)',
      'PVC Lamination Sharpness Filter (boosts text clarity & bar/QR codes)',
      'Precise corner radius guides and scissor cutting crop marks'
    ],
    keyFeaturesHi: [
      'मानक CR80 साइज (85.6mm x 54mm) 300 DPI अल्ट्रा एचडी आउटपुट',
      'कार्ड के आगे व पीछे (Front & Back) का परफेक्ट अलाइनमेंट',
      'आधार, पैन, वोटर, आयुष्मान व ड्राइविंग लाइसेंस हेतु रेडीमेड प्रीसेट',
      '4x6 इंच फोटो शीट या पूरी A4 शीट पर प्रिंट करने का विकल्प',
      'पीवीसी कार्ड लैमिनेशन हेतु विशेष एचडी शार्पनेस फिल्टर',
      'काटने में आसानी के लिए कटिंग क्रॉप मार्क व राउंड कॉर्नर गाइड'
    ],
    supportedFormatsEn: 'JPG, PNG, PDF (Page snapshots), WEBP',
    supportedFormatsHi: 'जेपीजी, पीएनजी, पीडीएफ, वेबपी',
    privacyGuaranteeEn: 'Client-side processing ensures your confidential Aadhaar and PAN documents remain exclusively in your browser memory.',
    privacyGuaranteeHi: 'आपका आधार व पैन कार्ड 100% सुरक्षित रहता है। कोई डाटा सर्वर पर स्टोर या ट्रांसफर नहीं होता।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Upload Front & Back Sides',
        titleHi: 'कार्ड के आगे व पीछे का भाग चुनें',
        descriptionEn: 'Upload the front image and back image of your identity card.',
        descriptionHi: 'पहचान पत्र के सामने और पीछे की फोटो चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Select Card Type & Paper',
        titleHi: 'कार्ड प्रकार व पेपर चुनें',
        descriptionEn: 'Choose card template (Aadhaar/PAN/Voter) and sheet size (4x6 or A4).',
        descriptionHi: 'कार्ड का नाम चुनें और 4x6 या A4 पेपर साइज सेलेक्ट करें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Download Print-Ready Sheet',
        titleHi: 'प्रिंटेबल शीट डाउनलोड करें',
        descriptionEn: 'Download the 300 DPI high-res sheet or PDF ready for direct inkjet or thermal PVC printing.',
        descriptionHi: '300 DPI शीट डाउनलोड करें और पीवीसी कार्ड या फोटो पेपर पर प्रिंट करें।'
      }
    ],
    faqs: [
      {
        questionEn: 'What is the exact physical size of an Aadhaar or PAN PVC Smart Card?',
        questionHi: 'पीवीसी स्मार्ट आधार या पैन कार्ड का असली साइज क्या होता है?',
        answerEn: 'The international standard CR80 dimensions are 85.60 mm in width by 53.98 mm in height (3.375 x 2.125 inches), exactly like an ATM bank card. This tool generates files matching this exact millimeter specification.',
        answerHi: 'आधिकारिक CR80 साइज 85.6 मिमी चौड़ाई और 53.98 मिमी ऊंचाई (बिल्कुल एटीएम कार्ड जैसा) होता है। यह टूल इसी एक्यूरेट नाप में फाइल बनाता है।'
      },
      {
        questionEn: 'How to print on PVC card using an inkjet printer at home or cyber cafe?',
        questionHi: 'इंकजेट प्रिंटर से पीवीसी कार्ड कैसे प्रिंट करें?',
        answerEn: 'Export the 4x6 or A4 sheet from this tool, print on Dragon PVC Sheet or Inkjet PVC Printable Sheets with high-quality photo settings, laminate with a heat pouch laminator, and punch using a standard PVC card cutter.',
        answerHi: 'इस टूल से 4x6 या A4 शीट डाउनलोड करें, इंकजेट पीवीसी शीट पर हाई-क्वालिटी प्रिंट करें, लैमिनेशन मशीन से हीट करें और डाई कटर से काटें।'
      }
    ],
    seoTitle: 'Pro ID Card Printer Online Free — Aadhaar, PAN, Voter Smart PVC Card Sheet | Dream Pixel',
    seoDescription: 'Create CR80 standard 85.6x54mm print sheets for Aadhaar, PAN, Voter, and Ayushman cards on 4x6 and A4 paper for free. Perfect for PVC card printing.',
    keywords: ['pvc id card printer online', 'aadhaar card pvc print maker', 'pan card print sheet generator', 'cr80 id card size maker', 'pvc card printing khatima']
  },
  {
    id: 'guide-and-blog',
    nameEn: 'Cyber Cafe Guides, Citizen Tutorials & Blog',
    nameHi: 'सरकारी योजना गाइड, ई-डिस्ट्रिक्ट ट्यूटोरियल व ब्लॉग',
    taglineEn: 'Complete step-by-step guides for eDistrict certificates, exam form specs, PM schemes & digital tools.',
    taglineHi: 'आय, मूल निवास, जाति प्रमाण पत्र, एसएससी फोटो नियम व सरकारी योजनाओं की संपूर्ण चरणबद्ध गाइड।',
    category: 'guide',
    categoryLabelEn: 'Guides & Knowledge Hub',
    categoryLabelHi: 'गाइड व ब्लॉग ज्ञान केंद्र',
    badge: 'Official Handbook',
    iconName: 'BookOpen',
    shortDescEn: 'Comprehensive library of practical guides, document checklists, step-by-step application walkthroughs, and Cyber Cafe expert tips for citizens and students.',
    shortDescHi: 'उत्तराखंड ई-डिस्ट्रिक्ट प्रमाण पत्र, सरकारी नौकरी फॉर्म, आधार सुधार, आयुष्मान कार्ड व साइबर कैफे बिजनेस टिप्स की आसान भाषा में गाइड व ब्लॉग।',
    longDescriptionEn: 'The Dream Pixel Citizen Knowledge Hub & Blog offers detailed, verified step-by-step guides on citizen documentation and online services. Learn how to apply for Uttarakhand Income, Domicile (Mool Niwas), Caste, and Character Certificates without middleman hassles, understand exact photo and signature rules for SSC/UPSC/Police recruitment forms, resolve Aadhaar mobile OTP and biometric lock issues, and master essential Cyber Cafe tools.',
    longDescriptionHi: 'ड्रीम पिक्सल सिटीजन नॉलेज हब और ब्लॉग नागरिकों, विद्यार्थियों और दुकानदारों के लिए उपयोगी गाइड और ब्लॉग प्रदान करता है। उत्तराखंड ई-डिस्ट्रिक्ट पोर्टल से आय, स्थाई निवास व जाति प्रमाण पत्र का आवेदन कैसे करें, एसएससी व पुलिस भर्ती में फोटो-साइन के सही नियम क्या हैं, आधार कार्ड में मोबाइल नंबर लिंक व फिंगरप्रिंट लॉक समस्याओं का समाधान और साइबर कैफे के उपयोगी टिप्स आसान हिंदी व इंग्लिश में पढ़ें।',
    keyFeaturesEn: [
      'Step-by-step Uttarakhand eDistrict portal guides with exact document lists',
      'Govt Exam photo & signature sizing rules to prevent form rejections',
      'Aadhaar, PAN Card & Ayushman Bharat Card troubleshooting handbooks',
      'Searchable guide catalog with instant WhatsApp sharing and PDF export',
      'Direct one-click integration with our in-browser PDF & photo tools',
      'Regularly updated with latest 2025-2026 government notifications'
    ],
    keyFeaturesHi: [
      'उत्तराखंड ई-डिस्ट्रिक्ट प्रमाण पत्रों की चरणबद्ध गाइड व आवश्यक डाक्यूमेंट्स लिस्ट',
      'सरकारी नौकरी परीक्षा फॉर्म में फोटो व साइन रिजेक्शन से बचने के नियम',
      'आधार कार्ड, पैन कार्ड सुधार व आयुष्मान भारत गोल्डन कार्ड गाइड',
      'सर्च फिल्टर, व्हाट्सएप शेयरिंग व गाइड को पीडीएफ में सेव करने की सुविधा',
      'गाइड में दिए गए टूल्स पर 1-क्लिक में जाने का सीधा लिंक',
      'नवीनतम सरकारी नियमों व नोटिफिकेशन के अनुसार 100% वेरीफाइड जानकारी'
    ],
    supportedFormatsEn: 'Interactive Web Guides, Printable PDF, WhatsApp Share',
    supportedFormatsHi: 'इंटरएक्टिव वेब गाइड, प्रिंटेबल पीडीएफ, व्हाट्सएप शेयर',
    privacyGuaranteeEn: 'Open educational resource for public citizen awareness and cyber cafe operations.',
    privacyGuaranteeHi: 'नागरिक जागरूकता और छात्र सहायता हेतु 100% निशुल्क ज्ञान केंद्र।',
    steps: [
      {
        stepNumber: 1,
        titleEn: 'Browse or Search Topic',
        titleHi: 'टॉपिक खोजें या चुनें',
        descriptionEn: 'Search for Income Certificate, SSC Photo, Domicile, or PVC printing guides.',
        descriptionHi: 'आय प्रमाण पत्र, मूल निवास, एसएससी फॉर्म या पीवीसी प्रिंटिंग में से विषय चुनें।'
      },
      {
        stepNumber: 2,
        titleEn: 'Read Step-by-Step Instructions',
        titleHi: 'चरणबद्ध गाइड व चेकलिस्ट पढ़ें',
        descriptionEn: 'Check required documents, official fees, processing timelines, and portal links.',
        descriptionHi: 'आवश्यक दस्तावेज, शुल्क, सरकारी पोर्टल लिंक और समय-सीमा की पूरी जानकारी देखें।'
      },
      {
        stepNumber: 3,
        titleEn: 'Use Free Tools or Share',
        titleHi: 'टूल्स का इस्तेमाल करें या शेयर करें',
        descriptionEn: 'Directly prepare your files using our free tools or share the guide via WhatsApp.',
        descriptionHi: 'दिए गए मुफ्त टूल्स से अपनी फाइल तैयार करें या व्हाट्सएप पर दोस्तों को भेजें।'
      }
    ],
    faqs: [
      {
        questionEn: 'Are these guides updated for Uttarakhand eDistrict portal (2025-2026)?',
        questionHi: 'क्या ये गाइड उत्तराखंड ई-डिस्ट्रिक्ट पोर्टल के नए नियमों के अनुसार हैं?',
        answerEn: 'Yes! All guides are verified against official Uttarakhand government portals (edistrict.uk.gov.in, ssc.gov.in, uidai.gov.in) with up-to-date document checklists and Tehsil verification workflows.',
        answerHi: 'जी हाँ! सभी गाइड आधिकारिक सरकारी पोर्टलों और तहसील सत्यापन नियमों के अनुसार पूरी तरह अपडेटेड और जांची गई हैं।'
      },
      {
        questionEn: 'Can I share these guide checklists with customers or friends?',
        questionHi: 'क्या मैं इन गाइड को अपने ग्राहकों या दोस्तों को व्हाट्सएप पर भेज सकता हूँ?',
        answerEn: 'Yes, every guide includes a one-click "Share via WhatsApp" button that formats the checklist and instructions into a clean text message.',
        answerHi: 'जी हाँ, प्रत्येक गाइड में "व्हाट्सएप पर शेयर करें" बटन है जिससे पूरी चेकलिस्ट साफ मैसेज के रूप में शेयर हो जाती है।'
      }
    ],
    seoTitle: 'Cyber Cafe Guides, Citizen Tutorials & Govt Exam Blog | Dream Pixel Khatima',
    seoDescription: 'Read step-by-step guides for Uttarakhand Income & Domicile certificates, SSC exam photo rules, Aadhaar updates, and cyber cafe tips online for free.',
    keywords: ['cyber cafe guide and blog', 'edistrict uttarakhand income certificate guide', 'ssc photo signature rules guide', 'how to make pvc aadhaar card', 'khatima cyber cafe tutorials']
  }
];

export function getToolById(id: string): ToolMetadata | undefined {
  return TOOLS_DATA.find((tool) => tool.id === id);
}

export function getAllToolIds(): string[] {
  return TOOLS_DATA.map((tool) => tool.id);
}

export function getRelatedTools(currentToolId: string, limit: number = 3): ToolMetadata[] {
  const current = getToolById(currentToolId);
  if (!current) return TOOLS_DATA.slice(0, limit);
  
  // Prefer same category first
  const sameCat = TOOLS_DATA.filter((t) => t.id !== currentToolId && t.category === current.category);
  const diffCat = TOOLS_DATA.filter((t) => t.id !== currentToolId && t.category !== current.category);
  
  return [...sameCat, ...diffCat].slice(0, limit);
}
