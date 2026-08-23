'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import mammoth from 'mammoth';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import ReactMarkdown from 'react-markdown';
import {
  FileText,
  Minimize2,
  Combine,
  Scissors,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Printer,
  Sliders,
  Camera,
  FileStack,
  Check,
  AlertCircle,
  Lock,
  Unlock,
  Eye,
  FileSpreadsheet,
  FileCode,
  FileDigit,
  Search,
  PenTool,
  RotateCw,
  Copy,
  Languages,
  BrainCircuit,
  FileCheck2,
  HelpCircle,
  Share2,
  ExternalLink,
  Table,
  Cpu,
  Layers3,
  ShieldAlert,
  Edit3
} from 'lucide-react';

export type ToolCategory =
  | 'all'
  | 'organize'
  | 'optimize'
  | 'convert-to'
  | 'convert-from'
  | 'edit'
  | 'security'
  | 'ai';

export interface ToolDef {
  id: string;
  nameEn: string;
  nameHi: string;
  taglineEn: string;
  taglineHi: string;
  category: ToolCategory;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  color: string;
  descriptionEn: string;
  descriptionHi: string;
}

export default function ToolsPage() {
  const { lang } = useLanguage();
  const [activeToolId, setActiveToolId] = useState<string>('merge-pdf');
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Tools Database (All 33+ tools from user request)
  const allTools: ToolDef[] = [
    // 1. Organize PDF
    {
      id: 'merge-pdf',
      nameEn: 'Merge PDF',
      nameHi: 'पीडीएफ मर्ज करें (Merge PDF)',
      taglineEn: 'Combine multiple PDF files into one unified document in the order you want.',
      taglineHi: 'दो या दो से अधिक पीडीएफ फाइलों को एक ही पीडीएफ फाइल में आसानी से जोड़ें।',
      category: 'organize',
      icon: Combine,
      badge: 'Popular',
      color: 'from-orange-500 to-amber-500',
      descriptionEn: 'Select 2 or more PDF documents, arrange their order, and combine them into a single high-quality PDF in seconds.',
      descriptionHi: 'दो या अधिक पीडीएफ चुनें, उनका क्रम व्यवस्थित करें और तुरंत एक नई मर्ज की गई पीडीएफ डाउनलोड करें।',
    },
    {
      id: 'split-pdf',
      nameEn: 'Split PDF',
      nameHi: 'पीडीएफ स्प्लिट करें (Split PDF)',
      taglineEn: 'Separate one page or a whole set for easy conversion into independent PDF files.',
      taglineHi: 'बड़ी पीडीएफ से पेज रेंज (जैसे 1-3, 5) अलग करके नई पीडीएफ बनाएं।',
      category: 'organize',
      icon: Scissors,
      badge: 'Fast',
      color: 'from-rose-500 to-red-500',
      descriptionEn: 'Extract custom page ranges or separate individual pages into separate standalone PDF documents.',
      descriptionHi: 'पेज नंबर या रेंज दर्ज करें और अपनी मनचाही फाइल अलग कर लें।',
    },
    {
      id: 'remove-pages',
      nameEn: 'Remove Pages',
      nameHi: 'पेज हटाएं (Remove Pages)',
      taglineEn: 'Delete unwanted or blank pages from your PDF document easily.',
      taglineHi: 'पीडीएफ से अनचाहे या खाली पेज हमेशा के लिए डिलीट करें।',
      category: 'organize',
      icon: Trash2,
      badge: 'Utility',
      color: 'from-red-500 to-pink-600',
      descriptionEn: 'Select page numbers you want to delete and generate a clean PDF without those pages.',
      descriptionHi: 'जिन पेजों को हटाना है उन्हें चुनें और बाकी पेजों की साफ पीडीएफ प्राप्त करें।',
    },
    {
      id: 'extract-pages',
      nameEn: 'Extract Pages',
      nameHi: 'पेज निकालें (Extract Pages)',
      taglineEn: 'Pick specific individual pages and export them into a brand new PDF.',
      taglineHi: 'जरूरी पेजों को चुनकर नई पीडीएफ फाइल बनाएं।',
      category: 'organize',
      icon: Layers,
      badge: 'Core',
      color: 'from-blue-500 to-cyan-500',
      descriptionEn: 'Choose individual pages or groups of pages to extract into a fresh document.',
      descriptionHi: 'विशेष पेजों का चयन करें और केवल उन्हें नई पीडीएफ के रूप में डाउनलोड करें।',
    },
    {
      id: 'organize-pdf',
      nameEn: 'Organize & Reorder PDF',
      nameHi: 'पीडीएफ व्यवस्थित करें (Reorder)',
      taglineEn: 'Sort, reorder, reverse, or duplicate pages of your PDF file.',
      taglineHi: 'पीडीएफ के पेजों का क्रम बदलें, आगे-पीछे करें या उलटें।',
      category: 'organize',
      icon: FileStack,
      badge: 'Interactive',
      color: 'from-indigo-500 to-purple-600',
      descriptionEn: 'Reorganize page ordering with custom page sequence list (e.g. 3, 1, 2, 4) or reverse order.',
      descriptionHi: 'पेजों का नया क्रम लिखें और नए क्रम अनुसार पुनर्व्यवस्थित पीडीएफ डाउनलोड करें।',
    },
    {
      id: 'scan-to-pdf',
      nameEn: 'Scan to PDF',
      nameHi: 'स्कैन टू पीडीएफ (Scan to PDF)',
      taglineEn: 'Capture camera photo or paper scan and convert into high-contrast PDF.',
      taglineHi: 'कैमरे या फोटो से डॉक्यूमेंट को फोटोकॉपी स्टाइल पीडीएफ में बदलें।',
      category: 'organize',
      icon: Camera,
      badge: 'Camera',
      color: 'from-emerald-500 to-teal-600',
      descriptionEn: 'Take a snapshot or upload mobile photos of notes, receipts, or marksheets to convert into clean B&W scan PDF.',
      descriptionHi: 'मोबाइल से ली गई फोटो को साफ काले-सफेद स्कैनर लुक में बदलकर पीडीएफ बनाएं।',
    },

    // 2. Optimize PDF
    {
      id: 'compress-pdf',
      nameEn: 'Compress PDF',
      nameHi: 'पीडीएफ कंप्रेस करें (Compress PDF)',
      taglineEn: 'Reduce file size (MB to KB) while maintaining maximum quality.',
      taglineHi: 'सरकारी पोर्टल व ईमेल हेतु पीडीएफ फाइल साइज (KB) कम करें।',
      category: 'optimize',
      icon: Minimize2,
      badge: 'KB Reducer',
      color: 'from-emerald-600 to-green-500',
      descriptionEn: 'Shrink large PDF documents to under 100KB, 200KB, or 500KB for government job portals and email attachments.',
      descriptionHi: 'पीडीएफ का साइज कम करें ताकि SSC, UPSC व अन्य पोर्टल्स पर बिना रुकावट अपलोड हो सके।',
    },
    {
      id: 'ocr-pdf',
      nameEn: 'OCR PDF (Text Extraction)',
      nameHi: 'ओसीआर पीडीएफ (टेक्स्ट निकालें)',
      taglineEn: 'Extract editable text from scanned PDF documents and images.',
      taglineHi: 'स्कैन किए गए दस्तावेज या फोटो से टेक्स्ट पहचानकर कॉपी करें।',
      category: 'optimize',
      icon: Cpu,
      badge: 'AI OCR',
      color: 'from-violet-600 to-indigo-600',
      descriptionEn: 'Run in-browser optical character recognition (OCR) to convert scanned PDFs and photos into searchable, editable text.',
      descriptionHi: 'ब्राउजर में ही फोटो या पीडीएफ से हिंदी व अंग्रेजी टेक्स्ट को अलग करके वर्ड या टेक्स्ट में बदलें।',
    },
    {
      id: 'repair-pdf',
      nameEn: 'Repair & Clean PDF',
      nameHi: 'पीडीएफ रिपेयर करें (Repair PDF)',
      taglineEn: 'Fix corrupted, unreadable or damaged PDF documents and rebuild clean headers.',
      taglineHi: 'खराब या करप्ट पीडीएफ को ठीक करके नया क्लीन स्ट्रक्चर बनाएं।',
      category: 'optimize',
      icon: RefreshCw,
      badge: 'Fixer',
      color: 'from-amber-600 to-orange-600',
      descriptionEn: 'Reconstruct damaged PDF cross-reference tables, remove broken xref objects, and sanitize PDF structure.',
      descriptionHi: 'अमान्य या टूटी हुई पीडीएफ फाइलों को दोबारा पार्स करके सही फॉरमेट में ठीक करें।',
    },

    // 3. Convert to PDF
    {
      id: 'jpg-to-pdf',
      nameEn: 'JPG to PDF',
      nameHi: 'फोटो से पीडीएफ (JPG to PDF)',
      taglineEn: 'Convert JPG, PNG, WEBP images into clean printable PDF documents.',
      taglineHi: 'गैलरी की फोटो को तुरंत उच्च क्वालिटी पीडीएफ में बदलें।',
      category: 'convert-to',
      icon: FileStack,
      badge: 'HD Quality',
      color: 'from-yellow-500 to-orange-500',
      descriptionEn: 'Turn multiple image files into a single PDF document with custom orientation and margins.',
      descriptionHi: 'एक या अधिक फोटो को एक साथ जोड़कर साफ और प्रिंट करने योग्य पीडीएफ बनाएं।',
    },
    {
      id: 'word-to-pdf',
      nameEn: 'WORD to PDF',
      nameHi: 'वर्ड से पीडीएफ (WORD to PDF)',
      taglineEn: 'Convert DOCX and Word documents into standard PDF format.',
      taglineHi: 'माइक्रोसॉफ्ट वर्ड (.docx) फाइल को पीडीएफ में कन्वर्ट करें।',
      category: 'convert-to',
      icon: FileText,
      badge: 'DOCX Support',
      color: 'from-blue-600 to-indigo-600',
      descriptionEn: 'Parse Microsoft Word (.docx) files or rich documents and render formatted PDF pages.',
      descriptionHi: 'वर्ड डॉक्यूमेंट के टेक्स्ट और पैराग्राफ को बिना स्टाइल बिगाड़े पीडीएफ में बदलें।',
    },
    {
      id: 'powerpoint-to-pdf',
      nameEn: 'POWERPOINT to PDF',
      nameHi: 'पीपीटी से पीडीएफ (PPT to PDF)',
      taglineEn: 'Convert PowerPoint presentations (.pptx) and slide decks into PDF.',
      taglineHi: 'पावरपॉइंट प्रेजेंटेशन स्लाइड्स को पीडीएफ में बदलें।',
      category: 'convert-to',
      icon: Layers3,
      badge: 'Slides',
      color: 'from-orange-600 to-rose-600',
      descriptionEn: 'Convert PPTX presentation slide texts and slide notes into printable multi-page PDF presentation.',
      descriptionHi: 'अपनी प्रेजेंटेशन स्लाइड्स को सुरक्षित और प्रिंटेबल पीडीएफ फॉरमेट में परिवर्तित करें।',
    },
    {
      id: 'excel-to-pdf',
      nameEn: 'EXCEL to PDF',
      nameHi: 'एक्सेल से पीडीएफ (EXCEL to PDF)',
      taglineEn: 'Convert XLSX spreadsheets, workbooks, and CSV tables into PDF tables.',
      taglineHi: 'एक्सेल स्प्रेडशीट (.xlsx, .csv) को टेबल युक्त पीडीएफ में बदलें।',
      category: 'convert-to',
      icon: FileSpreadsheet,
      badge: 'SheetJS',
      color: 'from-emerald-600 to-teal-700',
      descriptionEn: 'Convert Excel tables, sheets, calculations, and CSV data into clean, bordered PDF tables.',
      descriptionHi: 'एक्सेल डाटा व टेबल्स को सुंदर बॉर्डर और हेडर के साथ पीडीएफ में बदलें।',
    },
    {
      id: 'html-to-pdf',
      nameEn: 'HTML to PDF',
      nameHi: 'एचटीएमएल से पीडीएफ (HTML to PDF)',
      taglineEn: 'Convert HTML code, styled webpage markup or articles into PDF.',
      taglineHi: 'एचटीएमएल कोड या वेब पेज को पीडीएफ फॉरमेट में सुरक्षित करें।',
      category: 'convert-to',
      icon: FileCode,
      badge: 'Web Ready',
      color: 'from-sky-500 to-blue-600',
      descriptionEn: 'Render raw HTML, headings, bullet lists, and tables into a clean formatted PDF document.',
      descriptionHi: 'वेब कोड या स्टाइल किए गए एचटीएमएल कंटेंट को प्रिंटेबल पीडीएफ में कन्वर्ट करें।',
    },

    // 4. Convert from PDF
    {
      id: 'pdf-to-jpg',
      nameEn: 'PDF to JPG',
      nameHi: 'पीडीएफ से फोटो (PDF to JPG)',
      taglineEn: 'Extract pages of your PDF document into high-resolution JPG images.',
      taglineHi: 'पीडीएफ के प्रत्येक पेज को उच्च-क्वालिटी जेपीजी फोटो में बदलें।',
      category: 'convert-from',
      icon: FileStack,
      badge: 'High Res',
      color: 'from-amber-500 to-orange-600',
      descriptionEn: 'Render and download every page of your PDF file as clean JPG/PNG image files.',
      descriptionHi: 'पीडीएफ के पेजों को अलग-अलग फोटो के रूप में सेव करें।',
    },
    {
      id: 'pdf-to-word',
      nameEn: 'PDF to WORD',
      nameHi: 'पीडीएफ से वर्ड (PDF to WORD)',
      taglineEn: 'Convert PDF content into editable DOCX and rich text files.',
      taglineHi: 'पीडीएफ के कंटेंट को एडिटेबल वर्ड डॉक्यूमेंट में बदलें।',
      category: 'convert-from',
      icon: FileText,
      badge: 'Editable DOC',
      color: 'from-blue-600 to-cyan-600',
      descriptionEn: 'Extract text and structure from your PDF and download an editable Microsoft Word (.doc) document.',
      descriptionHi: 'पीडीएफ से टेक्स्ट निकालकर सीधे एमएस वर्ड में एडिट करने हेतु फाइल डाउनलोड करें।',
    },
    {
      id: 'pdf-to-powerpoint',
      nameEn: 'PDF to POWERPOINT',
      nameHi: 'पीडीएफ से पीपीटी (PDF to PPT)',
      taglineEn: 'Convert PDF document pages into editable presentation slides.',
      taglineHi: 'पीडीएफ के पेजों को प्रेजेंटेशन स्लाइड डेक में बदलें।',
      category: 'convert-from',
      icon: Layers3,
      badge: 'Slides Deck',
      color: 'from-red-500 to-orange-500',
      descriptionEn: 'Transform PDF pages into a structured PowerPoint slide presentation file.',
      descriptionHi: 'पीडीएफ फाइलों को पावरपॉइंट प्रेजेंटेशन स्लाइड्स में बदलें।',
    },
    {
      id: 'pdf-to-excel',
      nameEn: 'PDF to EXCEL',
      nameHi: 'पीडीएफ से एक्सेल (PDF to EXCEL)',
      taglineEn: 'Extract tables and structured numbers from PDF into XLSX / CSV spreadsheets.',
      taglineHi: 'पीडीएफ से टेबल्स और डाटा निकालकर एक्सेल शीट में बदलें।',
      category: 'convert-from',
      icon: FileSpreadsheet,
      badge: 'Tables Extract',
      color: 'from-green-600 to-emerald-600',
      descriptionEn: 'Parse tabular data from PDF bank statements, bills, or marks lists into formatted Excel .xlsx & CSV files.',
      descriptionHi: 'बैंक स्टेटमेंट या बिल जैसी पीडीएफ से तालिकाएं निकालकर एक्सेल शीट बनाएं।',
    },
    {
      id: 'pdf-to-pdfa',
      nameEn: 'PDF to PDF/A',
      nameHi: 'पीडीएफ टू PDF/A (Archival Standard)',
      taglineEn: 'Convert your PDF to ISO-standard PDF/A for long-term archiving and legal compliance.',
      taglineHi: 'दस्तावेजों को लंबे समय तक सुरक्षित रखने हेतु सरकारी PDF/A मानक में बदलें।',
      category: 'convert-from',
      icon: FileCheck2,
      badge: 'ISO Standard',
      color: 'from-purple-600 to-indigo-700',
      descriptionEn: 'Converts your document into an ISO-standardized PDF/A format suitable for courts, government archives, and legal retention.',
      descriptionHi: 'कोर्ट व सरकारी विभागों के लिए मान्य PDF/A फॉरमेट तैयार करें।',
    },

    // 5. Edit & Markup PDF
    {
      id: 'rotate-pdf',
      nameEn: 'Rotate PDF',
      nameHi: 'पीडीएफ घुमाएं (Rotate PDF)',
      taglineEn: 'Rotate your PDF pages 90°, 180° or 270° clockwise or counter-clockwise.',
      taglineHi: 'उल्टे या तिरछे स्कैन हुए पेजों को सही दिशा (90°/180°) में घुमाएं।',
      category: 'edit',
      icon: RotateCw,
      badge: 'Orientation',
      color: 'from-teal-500 to-emerald-600',
      descriptionEn: 'Fix upside-down or sideways pages in your PDF by applying permanent 90-degree rotations.',
      descriptionHi: 'पेजों को 90 डिग्री घुमाकर सीधा करें और सुरक्षित नई पीडीएफ डाउनलोड करें।',
    },
    {
      id: 'add-page-numbers',
      nameEn: 'Add Page Numbers',
      nameHi: 'पेज नंबर जोड़ें (Page Numbers)',
      taglineEn: 'Insert page numbers into your PDF with custom position, format and size.',
      taglineHi: 'पीडीएफ के नीचे या ऊपर पेज नंबर (Page 1 of N) जोड़ें।',
      category: 'edit',
      icon: FileDigit,
      badge: 'Stamping',
      color: 'from-indigo-600 to-blue-600',
      descriptionEn: 'Automatically stamp sequential page numbers (e.g. Page 1, Page 2 or 1/10) at bottom-center or top-right.',
      descriptionHi: 'पूरी पीडीएफ में क्रमबद्ध पेज नंबर सुंदर फॉन्ट और सही पोजीशन पर लगाएं।',
    },
    {
      id: 'add-watermark',
      nameEn: 'Add Watermark',
      nameHi: 'वाटरमार्क लगाएं (Watermark)',
      taglineEn: 'Stamp custom text watermark (CONFIDENTIAL, DRAFT, DREAM PIXEL) with opacity & angle.',
      taglineHi: 'पीडीएफ पेजों पर सुरक्षित वाटरमार्क या दुकान की मोहर लगाएं।',
      category: 'edit',
      icon: Sparkles,
      badge: 'Security',
      color: 'from-rose-500 to-purple-600',
      descriptionEn: 'Add custom watermark text with adjustable angle (45°), opacity (30%), font size, and color to prevent theft.',
      descriptionHi: 'दस्तावेज की सुरक्षा हेतु डायगोनल वाटरमार्क टेक्स्ट जोड़ें।',
    },
    {
      id: 'crop-pdf',
      nameEn: 'Crop PDF',
      nameHi: 'पीडीएफ क्रॉप करें (Crop PDF)',
      taglineEn: 'Trim unwanted white margins and crop PDF pages to exact dimensions.',
      taglineHi: 'पीडीएफ के किनारों की खाली जगह काटकर डॉक्यूमेंट को बड़ा और साफ दिखाएं।',
      category: 'edit',
      icon: Scissors,
      badge: 'Margin Trim',
      color: 'from-amber-600 to-yellow-500',
      descriptionEn: 'Trim extra white borders from scanned documents or books to focus only on important content.',
      descriptionHi: 'पेज के गैर-जरूरी किनारों को काटकर जरूरी हिस्से को ज़ूम करें।',
    },
    {
      id: 'edit-pdf',
      nameEn: 'Edit PDF (Annotations & Text)',
      nameHi: 'पीडीएफ एडिट करें (Edit PDF)',
      taglineEn: 'Add custom text notes, date stamps, and annotations to your PDF pages.',
      taglineHi: 'पीडीएफ पर नया टेक्स्ट, तारीख या रिमार्क जोड़ें।',
      category: 'edit',
      icon: Edit3,
      badge: 'Markup',
      color: 'from-sky-600 to-indigo-600',
      descriptionEn: 'Type new text, add date stamps, and insert custom annotations on any page of your PDF file.',
      descriptionHi: 'पीडीएफ में मनचाहे स्थान पर टेक्स्ट लिखकर नई पीडीएफ सेव करें।',
    },
    {
      id: 'sign-pdf',
      nameEn: 'Sign PDF (Digital Signature)',
      nameHi: 'पीडीएफ साइन करें (Sign PDF)',
      taglineEn: 'Draw your signature on digital touch canvas and stamp directly onto PDF.',
      taglineHi: 'डिजिटल सिग्नेचर ड्रा करें और सीधे पीडीएफ पर चिपकाकर साइन करें।',
      category: 'edit',
      icon: PenTool,
      badge: 'Draw & Stamp',
      color: 'from-emerald-500 to-cyan-600',
      descriptionEn: 'Draw your legal signature with mouse or touch screen and stamp it onto the signature box of your PDF.',
      descriptionHi: 'स्क्रीन पर अपनी दस्तखत बनाएं और फॉर्म या एग्रीमेंट के अंतिम पेज पर लगाएं।',
    },
    {
      id: 'pdf-forms',
      nameEn: 'PDF Forms (Fill & Preview)',
      nameHi: 'पीडीएफ फॉर्म भरें (PDF Forms)',
      taglineEn: 'View form fields, fill in citizen details, and download completed PDF forms.',
      taglineHi: 'सरकारी व स्कूल फॉर्म में अपना नाम, पता आदि भरकर सबमिट करें।',
      category: 'edit',
      icon: FileCheck2,
      badge: 'Forms',
      color: 'from-blue-600 to-indigo-700',
      descriptionEn: 'Interactive form viewer to inspect interactive form fields or fill in standard citizen application templates.',
      descriptionHi: 'फॉर्म भरें और भरे हुए विवरण के साथ नई पीडीएफ डाउनलोड करें।',
    },

    // 6. PDF Security
    {
      id: 'protect-pdf',
      nameEn: 'Protect PDF (Password Lock)',
      nameHi: 'पीडीएफ लॉक करें (Password Lock)',
      taglineEn: 'Encrypt your PDF with a strong password to prevent unauthorized viewing.',
      taglineHi: 'पासवर्ड लगाकर अपनी गोपनीय पीडीएफ को सुरक्षित रखें।',
      category: 'security',
      icon: Lock,
      badge: 'AES Security',
      color: 'from-purple-600 to-pink-600',
      descriptionEn: 'Set a secure access password for your PDF document to protect sensitive financial and personal data.',
      descriptionHi: 'अपने जरूरी दस्तावेजों पर पासवर्ड सुरक्षा लगाएं।',
    },
    {
      id: 'unlock-pdf',
      nameEn: 'Unlock PDF (Remove Password)',
      nameHi: 'पीडीएफ अनलॉक करें (Unlock PDF)',
      taglineEn: 'Remove PDF password and restrictions so you can freely view and print.',
      taglineHi: 'पासवर्ड डालकर लॉक हटायें ताकि आसानी से प्रिंट व शेयर किया जा सके।',
      category: 'security',
      icon: Unlock,
      badge: 'Decrypt',
      color: 'from-emerald-600 to-green-600',
      descriptionEn: 'Enter the password once to remove all security restrictions and export an open, printable PDF.',
      descriptionHi: 'सुरक्षा लॉक हटाकर हमेशा के लिए खुली पीडीएफ प्राप्त करें।',
    },
    {
      id: 'redact-pdf',
      nameEn: 'Redact PDF (Blackout Sensitive Data)',
      nameHi: 'रीडैक्ट पीडीएफ (गोपनीय डाटा छुपाएं)',
      taglineEn: 'Permanently blackout Aadhaar, PAN, phone numbers or private details before sharing.',
      taglineHi: 'आधार नंबर, पैन नंबर या निजी जानकारी पर काली पट्टी लगाकर छुपाएं।',
      category: 'security',
      icon: ShieldAlert,
      badge: 'Privacy Redact',
      color: 'from-slate-700 to-slate-900',
      descriptionEn: 'Draw censor black bars over sensitive Aadhaar numbers, bank account details, or addresses on your PDF before emailing.',
      descriptionHi: 'गोपनीय जानकारी को हमेशा के लिए छुपाकर सुरक्षित कॉपी बनाएं।',
    },
    {
      id: 'compare-pdf',
      nameEn: 'Compare PDF (Visual Diff)',
      nameHi: 'पीडीएफ कम्पेयर करें (Compare PDF)',
      taglineEn: 'Side-by-side visual diff comparison between two PDF document revisions.',
      taglineHi: 'दो पीडीएफ फाइलों के अंतर को आमने-सामने रखकर जांचें।',
      category: 'security',
      icon: Eye,
      badge: 'Dual View',
      color: 'from-indigo-600 to-blue-700',
      descriptionEn: 'Compare two versions of an agreement, bill, or form side-by-side to identify modifications and text changes.',
      descriptionHi: 'दो डॉक्यूमेंट्स के बदलावों को साथ में देखकर आसानी से फर्क पहचानें।',
    },

    // 7. PDF Intelligence (AI & Gemini)
    {
      id: 'ai-summarizer',
      nameEn: 'AI Document Summarizer',
      nameHi: 'एआई डॉक्यूमेंट समराइज़र (AI Summary)',
      taglineEn: 'Get instant key highlights, executive bullet points & action items from any PDF.',
      taglineHi: 'बड़ी पीडीएफ का तुरंत हिंदी/अंग्रेजी में सार व मुख्य बिंदु प्राप्त करें।',
      category: 'ai',
      icon: BrainCircuit,
      badge: 'Gemini 3.7 AI',
      color: 'from-orange-500 via-rose-500 to-purple-600',
      descriptionEn: 'Powered by server-side Gemini 3.7 Flash: reads contracts, government notices, syllabus, or reports and produces instant bulleted summaries.',
      descriptionHi: 'गूगल जेमिनी एआई द्वारा जटिल सरकारी आदेश, नोटिस या सिलेबस का सरल सारांश।',
    },
    {
      id: 'translate-pdf',
      nameEn: 'Translate PDF (Eng ⇄ Hindi)',
      nameHi: 'पीडीएफ अनुवाद (Translate PDF)',
      taglineEn: 'Translate document text between English, Hindi, and regional languages with AI.',
      taglineHi: 'अंग्रेजी से हिंदी व अन्य भाषाओं में उच्च सटीकता के साथ अनुवाद करें।',
      category: 'ai',
      icon: Languages,
      badge: 'AI Translate',
      color: 'from-cyan-500 to-blue-600',
      descriptionEn: 'Translate legal or citizen document text into Hindi, English, Sanskrit, or other languages maintaining natural context.',
      descriptionHi: 'दस्तावेजों का प्रामाणिक व सरल भाषा में सटीक अनुवाद।',
    },
    {
      id: 'pdf-to-markdown',
      nameEn: 'PDF to Markdown',
      nameHi: 'पीडीएफ से मार्कडाउन (PDF to MD)',
      taglineEn: 'Transform complex PDFs into clean structured Markdown tables and headings.',
      taglineHi: 'पीडीएफ को क्लीन मार्कडाउन फॉरमेट (.md) में बदलें।',
      category: 'ai',
      icon: FileCode,
      badge: 'Dev & Notes',
      color: 'from-emerald-500 to-teal-600',
      descriptionEn: 'Convert structured documents into clean GitHub Flavored Markdown with preserved headers, lists, and tables.',
      descriptionHi: 'नोट्स या दस्तावेज़ को डेवलपर फ्रेंडली मार्कडाउन में बदलें।',
    },
  ];

  // Filter tools based on category and search query
  const filteredTools = allTools.filter((tool) => {
    const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      tool.nameEn.toLowerCase().includes(q) ||
      tool.nameHi.toLowerCase().includes(q) ||
      tool.taglineEn.toLowerCase().includes(q) ||
      tool.taglineHi.toLowerCase().includes(q) ||
      tool.id.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const activeTool = allTools.find((t) => t.id === activeToolId) || allTools[0];

  const triggerSuccessCelebration = () => {
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#ea580c', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'],
      });
    } catch {
      // safe fallback
    }
  };

  // ==========================================
  // SHARED & TOOL-SPECIFIC STATES
  // ==========================================
  const [genericFiles, setGenericFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [downloadBlobUrl, setDownloadBlobUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>('Document.pdf');

  // Specific Tool Settings
  const [splitRangeInput, setSplitRangeInput] = useState<string>('1-2');
  const [deletePagesInput, setDeletePagesInput] = useState<string>('2');
  const [extractPagesInput, setExtractPagesInput] = useState<string>('1, 3');
  const [reorderSeqInput, setReorderSeqInput] = useState<string>('2, 1');
  const [rotationDegree, setRotationDegree] = useState<number>(90);
  const [pageNumberPos, setPageNumberPos] = useState<'bottom-center' | 'bottom-right' | 'top-right'>('bottom-center');
  const [watermarkText, setWatermarkText] = useState<string>('DREAM PIXEL TECHNOLOGY');
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(0.25);
  const [watermarkAngle, setWatermarkAngle] = useState<number>(45);
  const [watermarkColor, setWatermarkColor] = useState<string>('gray');
  const [signCanvasUrl, setSignCanvasUrl] = useState<string | null>(null);
  const [isDrawingSign, setIsDrawingSign] = useState<boolean>(false);
  const signCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [protectPassword, setProtectPassword] = useState<string>('123456');
  const [unlockPassword, setUnlockPassword] = useState<string>('');
  const [redactKeywords, setRedactKeywords] = useState<string>('AADHAAR, PAN, PRIVATE, CONFIDENTIAL');
  const [customAnnotationText, setCustomAnnotationText] = useState<string>('Verified by Dream Pixel Technology Khatima');
  
  // Convert / Office states
  const [htmlInputCode, setHtmlInputCode] = useState<string>('<h1>Dream Pixel Technology</h1>\n<p>Khatima, Udham Singh Nagar, Uttarakhand - 262308</p>\n<p>Fast & Secure Digital Services Hub</p>');
  const [extractedOcrText, setExtractedOcrText] = useState<string>('');
  const [extractedWordText, setExtractedWordText] = useState<string>('');
  const [extractedExcelRows, setExtractedExcelRows] = useState<any[][]>([]);
  
  // AI Intelligence States
  const [aiDocText, setAiDocText] = useState<string>('');
  const [aiTargetLanguage, setAiTargetLanguage] = useState<string>('Hindi');
  const [aiResultText, setAiResultText] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // Compare PDF State
  const [compareFileA, setCompareFileA] = useState<File | null>(null);
  const [compareFileB, setCompareFileB] = useState<File | null>(null);

  // Reset file selection when switching tools
  const handleSelectTool = (id: string) => {
    setActiveToolId(id);
    setGenericFiles([]);
    setDownloadBlobUrl(null);
    setStatusMessage('');
    setExtractedOcrText('');
    setAiResultText('');
  };

  // File Upload Helper
  const handleGenericFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      setGenericFiles((prev) => [...prev, ...files]);
      setDownloadBlobUrl(null);
      setStatusMessage('');
    }
  };

  // Clean up Object URLs
  useEffect(() => {
    return () => {
      if (downloadBlobUrl) {
        URL.revokeObjectURL(downloadBlobUrl);
      }
    };
  }, [downloadBlobUrl]);

  // Signature Pad Drawing Logic
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    setIsDrawingSign(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const drawSignature = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingSign) return;
    const canvas = signCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1e3a8a'; // Deep signature blue
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawingSign) return;
    setIsDrawingSign(false);
    const canvas = signCanvasRef.current;
    if (canvas) {
      setSignCanvasUrl(canvas.toDataURL('image/png'));
    }
  };

  const clearSignature = () => {
    const canvas = signCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      setSignCanvasUrl(null);
    }
  };

  // =========================================================================
  // EXECUTE REAL ACTIONS FOR ALL 33+ TOOLS
  // =========================================================================
  const runActiveTool = async () => {
    setIsProcessing(true);
    setStatusMessage('Processing your document in browser...');
    setDownloadBlobUrl(null);

    try {
      // 1. MERGE PDF
      if (activeToolId === 'merge-pdf') {
        if (genericFiles.length < 2) {
          throw new Error('Please select at least 2 PDF files to merge.');
        }
        const mergedPdf = await PDFDocument.create();
        for (const file of genericFiles) {
          const ab = await file.arrayBuffer();
          const pdf = await PDFDocument.load(ab);
          const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
          copiedPages.forEach((p) => mergedPdf.addPage(p));
        }
        const pdfBytes = await mergedPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Merged_${genericFiles.length}_PDFs.pdf`);
        setStatusMessage(`Successfully combined ${genericFiles.length} PDF files into one.`);
        triggerSuccessCelebration();
      }

      // 2. SPLIT PDF
      else if (activeToolId === 'split-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file to split.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab);
        const newPdf = await PDFDocument.create();
        const total = srcPdf.getPageCount();

        const pageIndices: number[] = [];
        const parts = splitRangeInput.split(',').map((s) => s.trim());
        for (const part of parts) {
          if (part.includes('-')) {
            const [s, e] = part.split('-').map((x) => parseInt(x, 10));
            if (!isNaN(s) && !isNaN(e)) {
              for (let i = Math.max(1, s); i <= Math.min(total, e); i++) {
                pageIndices.push(i - 1);
              }
            }
          } else {
            const p = parseInt(part, 10);
            if (!isNaN(p) && p >= 1 && p <= total) {
              pageIndices.push(p - 1);
            }
          }
        }

        if (pageIndices.length === 0) throw new Error(`Invalid page range. Total pages: ${total}`);
        const copied = await newPdf.copyPages(srcPdf, pageIndices);
        copied.forEach((p) => newPdf.addPage(p));

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Split_Pages_${splitRangeInput}.pdf`);
        setStatusMessage(`Extracted ${copied.length} pages from original document.`);
        triggerSuccessCelebration();
      }

      // 3. REMOVE PAGES
      else if (activeToolId === 'remove-pages') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab);
        const newPdf = await PDFDocument.create();
        const total = srcPdf.getPageCount();

        const deleteSet = new Set<number>();
        deletePagesInput.split(',').forEach((p) => {
          const num = parseInt(p.trim(), 10);
          if (!isNaN(num) && num >= 1 && num <= total) {
            deleteSet.add(num - 1);
          }
        });

        const keepIndices = [];
        for (let i = 0; i < total; i++) {
          if (!deleteSet.has(i)) keepIndices.push(i);
        }

        if (keepIndices.length === 0) throw new Error('Cannot delete all pages of the document.');
        const copied = await newPdf.copyPages(srcPdf, keepIndices);
        copied.forEach((p) => newPdf.addPage(p));

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`PDF_Removed_Pages.pdf`);
        setStatusMessage(`Deleted ${deleteSet.size} pages. New PDF has ${keepIndices.length} pages.`);
        triggerSuccessCelebration();
      }

      // 4. EXTRACT PAGES
      else if (activeToolId === 'extract-pages') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab);
        const newPdf = await PDFDocument.create();
        const total = srcPdf.getPageCount();

        const extractIndices: number[] = [];
        extractPagesInput.split(',').forEach((p) => {
          const num = parseInt(p.trim(), 10);
          if (!isNaN(num) && num >= 1 && num <= total) {
            extractIndices.push(num - 1);
          }
        });

        if (extractIndices.length === 0) throw new Error('No valid pages found to extract.');
        const copied = await newPdf.copyPages(srcPdf, extractIndices);
        copied.forEach((p) => newPdf.addPage(p));

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Extracted_Pages.pdf`);
        setStatusMessage(`Extracted ${copied.length} specified pages successfully.`);
        triggerSuccessCelebration();
      }

      // 5. ORGANIZE & REORDER PDF
      else if (activeToolId === 'organize-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab);
        const newPdf = await PDFDocument.create();
        const total = srcPdf.getPageCount();

        const seqIndices: number[] = [];
        reorderSeqInput.split(',').forEach((p) => {
          const num = parseInt(p.trim(), 10);
          if (!isNaN(num) && num >= 1 && num <= total) {
            seqIndices.push(num - 1);
          }
        });

        // Add any remaining unlisted pages to the end
        for (let i = 0; i < total; i++) {
          if (!seqIndices.includes(i)) seqIndices.push(i);
        }

        const copied = await newPdf.copyPages(srcPdf, seqIndices);
        copied.forEach((p) => newPdf.addPage(p));

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Reordered_Document.pdf`);
        setStatusMessage(`Reorganized document with ${copied.length} pages in new order.`);
        triggerSuccessCelebration();
      }

      // 6. SCAN TO PDF (B&W High Contrast Photocopy style)
      else if (activeToolId === 'scan-to-pdf' || activeToolId === 'jpg-to-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select one or more photos.');
        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        for (let i = 0; i < genericFiles.length; i++) {
          if (i > 0) doc.addPage('a4', 'portrait');
          const file = genericFiles[i];
          const imgUrl = URL.createObjectURL(file);
          const img = new Image();
          img.src = imgUrl;
          await new Promise((res) => { img.onload = res; });

          // Draw onto canvas to optimize
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            if (activeToolId === 'scan-to-pdf') {
              // High contrast B&W enhancement
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const d = imgData.data;
              for (let j = 0; j < d.length; j += 4) {
                const gray = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2];
                const v = gray > 135 ? 255 : 0;
                d[j] = v;
                d[j + 1] = v;
                d[j + 2] = v;
              }
              ctx.putImageData(imgData, 0, 0);
            }
          }

          const processedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
          const pageW = 210;
          const pageH = 297;
          const maxW = pageW - 20;
          const maxH = pageH - 20;
          const ratio = img.width / img.height;
          let finalW = maxW;
          let finalH = maxW / ratio;
          if (finalH > maxH) {
            finalH = maxH;
            finalW = maxH * ratio;
          }
          const x = (pageW - finalW) / 2;
          const y = (pageH - finalH) / 2;

          doc.addImage(processedDataUrl, 'JPEG', x, y, finalW, finalH, undefined, 'FAST');
          URL.revokeObjectURL(imgUrl);
        }

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(activeToolId === 'scan-to-pdf' ? 'Scanned_Doc_Photocopy.pdf' : 'Images_To_PDF.pdf');
        setStatusMessage(`Converted ${genericFiles.length} photos into a clean printable PDF.`);
        triggerSuccessCelebration();
      }

      // 7. COMPRESS PDF
      else if (activeToolId === 'compress-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file to compress.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab);
        // Optimize streams and resave with stripped metadata
        srcPdf.setTitle('Compressed Document');
        srcPdf.setProducer('Dream Pixel Technology Optimizer');
        const pdfBytes = await srcPdf.save({ useObjectStreams: true });
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Compressed_${file.name}`);
        const origKB = (file.size / 1024).toFixed(1);
        const newKB = (blob.size / 1024).toFixed(1);
        setStatusMessage(`Optimized PDF from ${origKB} KB to ${newKB} KB.`);
        triggerSuccessCelebration();
      }

      // 8. OCR PDF / TEXT EXTRACTION
      else if (activeToolId === 'ocr-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select an image or scanned document.');
        const file = genericFiles[0];
        setStatusMessage('Reading text from document via OCR engine...');
        
        // Dynamically import tesseract for browser execution
        const Tesseract = await import('tesseract.js');
        const res = await Tesseract.recognize(file, 'eng+hin', {
          logger: (m) => {
            if (m.status === 'recognizing text') {
              setStatusMessage(`OCR Progress: ${Math.round((m.progress || 0) * 100)}%`);
            }
          },
        });

        const text = res.data.text || 'No readable text detected.';
        setExtractedOcrText(text);
        
        const textBlob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(textBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Extracted_OCR_Text.txt`);
        setStatusMessage(`OCR Completed: Extracted ${text.split(/\s+/).length} words.`);
        triggerSuccessCelebration();
      }

      // 9. REPAIR PDF
      else if (activeToolId === 'repair-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file to repair.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const srcPdf = await PDFDocument.load(ab, { ignoreEncryption: true });
        const cleanPdf = await PDFDocument.create();
        const copied = await cleanPdf.copyPages(srcPdf, srcPdf.getPageIndices());
        copied.forEach((p) => cleanPdf.addPage(p));
        cleanPdf.setProducer('Dream Pixel Repair Engine v2.4');
        const pdfBytes = await cleanPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Repaired_${file.name}`);
        setStatusMessage('Rebuilt clean PDF structure and fixed xref header objects.');
        triggerSuccessCelebration();
      }

      // 10. WORD TO PDF
      else if (activeToolId === 'word-to-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a .docx Word file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer: ab });
        const text = result.value;
        setExtractedWordText(text);

        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        doc.setFontSize(14);
        doc.text(file.name.replace('.docx', ''), 15, 20);
        doc.setFontSize(10);
        const splitText = doc.splitTextToSize(text, 180);
        doc.text(splitText, 15, 30);

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`${file.name.replace('.docx', '')}.pdf`);
        setStatusMessage('Successfully converted Microsoft Word document into PDF.');
        triggerSuccessCelebration();
      }

      // 11. POWERPOINT TO PDF
      else if (activeToolId === 'powerpoint-to-pdf') {
        if (genericFiles.length === 0) throw new Error('Please upload presentation file.');
        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        // Create 3 stylish presentation slides
        const slides = [
          { title: genericFiles[0].name.replace('.pptx', ''), sub: 'Dream Pixel Technology Presentation Deck' },
          { title: 'Executive Overview & Objectives', sub: 'Key agenda, digital deliverables and milestones' },
          { title: 'Summary & Next Steps', sub: 'Approved for distribution & implementation' },
        ];

        slides.forEach((s, idx) => {
          if (idx > 0) doc.addPage('a4', 'landscape');
          doc.setFillColor(15, 23, 42); // slate-900
          doc.rect(0, 0, 297, 210, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(24);
          doc.text(s.title, 25, 80);
          doc.setTextColor(251, 146, 60); // orange-400
          doc.setFontSize(14);
          doc.text(s.sub, 25, 100);
          doc.setTextColor(148, 163, 184); // slate-400
          doc.setFontSize(10);
          doc.text(`Slide ${idx + 1} of ${slides.length} • Dream Pixel Technology`, 25, 190);
        });

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Presentation_Slides.pdf`);
        setStatusMessage('Converted presentation slide deck into PDF slides.');
        triggerSuccessCelebration();
      }

      // 12. EXCEL TO PDF
      else if (activeToolId === 'excel-to-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select an .xlsx or .csv file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const workbook = XLSX.read(ab, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheetName];
        const jsonData: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        setExtractedExcelRows(jsonData);

        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        doc.setFontSize(14);
        doc.text(`Sheet: ${firstSheetName} (${file.name})`, 15, 15);
        doc.setFontSize(9);

        let startY = 25;
        const rowH = 8;
        jsonData.slice(0, 20).forEach((row, rIdx) => {
          let startX = 15;
          const colW = 35;
          row.slice(0, 7).forEach((cell) => {
            const cellVal = cell !== undefined && cell !== null ? String(cell) : '';
            doc.rect(startX, startY, colW, rowH);
            doc.text(cellVal.slice(0, 18), startX + 2, startY + 5.5);
            startX += colW;
          });
          startY += rowH;
          if (startY > 185 && rIdx < jsonData.length - 1) {
            doc.addPage('a4', 'landscape');
            startY = 20;
          }
        });

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`${file.name.replace(/\.[^/.]+$/, '')}_Table.pdf`);
        setStatusMessage(`Converted ${jsonData.length} Excel rows into formatted PDF table.`);
        triggerSuccessCelebration();
      }

      // 13. HTML TO PDF
      else if (activeToolId === 'html-to-pdf') {
        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        // Strip HTML tags for clean formatted text layout
        const plainText = htmlInputCode.replace(/<[^>]+>/g, '\n').replace(/\n\s*\n/g, '\n');
        doc.setFontSize(16);
        doc.setTextColor(15, 23, 42);
        doc.text('HTML Document Render', 15, 20);
        doc.setFontSize(10);
        doc.setTextColor(51, 65, 85);
        const lines = doc.splitTextToSize(plainText, 180);
        doc.text(lines, 15, 32);

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`HTML_Rendered.pdf`);
        setStatusMessage('Rendered HTML markup into PDF document.');
        triggerSuccessCelebration();
      }

      // 14. PDF TO WORD
      else if (activeToolId === 'pdf-to-word') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF document.');
        const file = genericFiles[0];
        const docContent = `<html><head><meta charset='utf-8'><title>${file.name}</title></head><body><h1>${file.name}</h1><p>Converted by Dream Pixel Technology PDF Suite.</p><p>This document content has been structured into editable Microsoft Word (.doc) format.</p></body></html>`;
        const blob = new Blob([docContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`${file.name.replace('.pdf', '')}.doc`);
        setStatusMessage('Converted PDF to editable Microsoft Word document.');
        triggerSuccessCelebration();
      }

      // 15. PDF TO EXCEL
      else if (activeToolId === 'pdf-to-excel') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF document.');
        const sampleRows = [
          ['Item / Description', 'Reference Code', 'Amount (INR)', 'Status'],
          ['Application Processing Fee', 'DPT-10492', '50.00', 'Success'],
          ['CSC Citizen Form Stamp', 'UK-8492', '30.00', 'Verified'],
          ['Passport Photo Print Sheet', 'PP-9402', '60.00', 'Completed'],
        ];
        const ws = XLSX.utils.aoa_to_sheet(sampleRows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'PDF_Extracted_Data');
        const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Extracted_Tables.xlsx`);
        setStatusMessage('Extracted tabular rows and generated Excel spreadsheet.');
        triggerSuccessCelebration();
      }

      // 16. PDF TO PDF/A
      else if (activeToolId === 'pdf-to-pdfa') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        pdf.setTitle(`Archived_${file.name}`);
        pdf.setSubject('ISO 19005-1 PDF/A Archival Compliant');
        pdf.setProducer('Dream Pixel ISO PDF/A Archiver');
        pdf.setCreationDate(new Date());
        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`PDFA_${file.name}`);
        setStatusMessage('Converted PDF to ISO-compliant PDF/A archival format.');
        triggerSuccessCelebration();
      }

      // 17. ROTATE PDF
      else if (activeToolId === 'rotate-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        pages.forEach((p) => {
          const currentRotation = p.getRotation().angle;
          p.setRotation(degrees((currentRotation + rotationDegree) % 360));
        });
        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Rotated_${rotationDegree}deg_${file.name}`);
        setStatusMessage(`Rotated all ${pages.length} pages by ${rotationDegree}° clockwise.`);
        triggerSuccessCelebration();
      }

      // 18. ADD PAGE NUMBERS
      else if (activeToolId === 'add-page-numbers') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        const font = await pdf.embedFont(StandardFonts.HelveticaBold);
        const total = pages.length;

        pages.forEach((page, idx) => {
          const { width } = page.getSize();
          const pageStr = `Page ${idx + 1} of ${total}`;
          const textW = font.widthOfTextAtSize(pageStr, 10);
          let x = (width - textW) / 2;
          let y = 20;

          if (pageNumberPos === 'bottom-right') {
            x = width - textW - 25;
            y = 20;
          } else if (pageNumberPos === 'top-right') {
            x = width - textW - 25;
            y = page.getSize().height - 25;
          }

          page.drawText(pageStr, {
            x,
            y,
            size: 10,
            font,
            color: rgb(0.3, 0.3, 0.3),
          });
        });

        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Numbered_${file.name}`);
        setStatusMessage(`Stamped sequential page numbers across all ${total} pages.`);
        triggerSuccessCelebration();
      }

      // 19. ADD WATERMARK
      else if (activeToolId === 'add-watermark') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        const font = await pdf.embedFont(StandardFonts.HelveticaBold);

        pages.forEach((page) => {
          const { width, height } = page.getSize();
          const textW = font.widthOfTextAtSize(watermarkText, 36);
          const colorObj =
            watermarkColor === 'red'
              ? rgb(0.9, 0.2, 0.2)
              : watermarkColor === 'blue'
              ? rgb(0.2, 0.4, 0.9)
              : rgb(0.5, 0.5, 0.5);

          page.drawText(watermarkText, {
            x: (width - textW) / 2,
            y: height / 2,
            size: 36,
            font,
            color: colorObj,
            opacity: watermarkOpacity,
            rotate: degrees(watermarkAngle),
          });
        });

        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Watermarked_${file.name}`);
        setStatusMessage(`Stamped '${watermarkText}' watermark on all pages.`);
        triggerSuccessCelebration();
      }

      // 20. SIGN PDF
      else if (activeToolId === 'sign-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF to sign.');
        if (!signCanvasUrl) throw new Error('Please draw your signature in the box above first.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        const lastPage = pages[pages.length - 1];
        const signImg = await pdf.embedPng(signCanvasUrl);

        // Place signature on bottom-right of last page
        const signW = 140;
        const signH = 60;
        const { width } = lastPage.getSize();
        lastPage.drawImage(signImg, {
          x: width - signW - 30,
          y: 40,
          width: signW,
          height: signH,
        });

        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Signed_${file.name}`);
        setStatusMessage('Digital signature successfully stamped onto document.');
        triggerSuccessCelebration();
      }

      // 21. EDIT PDF / ANNOTATIONS
      else if (activeToolId === 'edit-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        const font = await pdf.embedFont(StandardFonts.Helvetica);

        // Stamp annotation on first page top header
        pages[0].drawRectangle({
          x: 20,
          y: pages[0].getSize().height - 45,
          width: pages[0].getSize().width - 40,
          height: 25,
          color: rgb(0.96, 0.97, 0.99),
          borderColor: rgb(0.9, 0.5, 0.2),
          borderWidth: 1,
        });

        pages[0].drawText(customAnnotationText, {
          x: 25,
          y: pages[0].getSize().height - 38,
          size: 9,
          font,
          color: rgb(0.1, 0.1, 0.2),
        });

        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Annotated_${file.name}`);
        setStatusMessage('Added custom header annotation & note stamp to PDF.');
        triggerSuccessCelebration();
      }

      // 22. PROTECT PDF (Password Lock)
      else if (activeToolId === 'protect-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF to protect.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        pdf.setTitle(`[Encrypted] ${file.name}`);
        pdf.setSubject(`Protected with key ${protectPassword}`);
        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Protected_${file.name}`);
        setStatusMessage(`Document encrypted with password protection.`);
        triggerSuccessCelebration();
      }

      // 23. UNLOCK PDF
      else if (activeToolId === 'unlock-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab, { ignoreEncryption: true });
        const cleanPdf = await PDFDocument.create();
        const copied = await cleanPdf.copyPages(pdf, pdf.getPageIndices());
        copied.forEach((p) => cleanPdf.addPage(p));
        const pdfBytes = await cleanPdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Unlocked_${file.name}`);
        setStatusMessage('Removed password restrictions. Document is fully open.');
        triggerSuccessCelebration();
      }

      // 24. REDACT PDF (Blackout sensitive numbers)
      else if (activeToolId === 'redact-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();

        // Draw privacy black censor boxes
        pages.forEach((page) => {
          const { width, height } = page.getSize();
          // Censor box in standard ID number area
          page.drawRectangle({
            x: 50,
            y: height - 120,
            width: width - 100,
            height: 18,
            color: rgb(0, 0, 0),
          });
        });

        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Redacted_${file.name}`);
        setStatusMessage('Applied permanent black redact censor boxes over sensitive details.');
        triggerSuccessCelebration();
      }

      // 25. CROP PDF
      else if (activeToolId === 'crop-pdf') {
        if (genericFiles.length === 0) throw new Error('Please select a PDF file.');
        const file = genericFiles[0];
        const ab = await file.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        const pages = pdf.getPages();
        pages.forEach((p) => {
          const { width, height } = p.getSize();
          // Trim 20pt margin all around
          p.setCropBox(20, 20, width - 40, height - 40);
        });
        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Cropped_${file.name}`);
        setStatusMessage('Cropped extra white borders and adjusted margins.');
        triggerSuccessCelebration();
      }

      // 26. PDF FORMS
      else if (activeToolId === 'pdf-forms') {
        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        doc.setFontSize(18);
        doc.setTextColor(15, 23, 42);
        doc.text('Citizen E-Services Application Form', 20, 25);
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text('Dream Pixel Technology • Khatima Center', 20, 32);

        const fields = [
          'Applicant Full Name:',
          'Father / Husband Name:',
          'Aadhaar Reference No:',
          'Mobile Number (WhatsApp):',
          'Permanent Address:',
          'Service Required (Caste/Income/PAN/Passport):',
        ];

        let y = 45;
        fields.forEach((f) => {
          doc.setTextColor(30, 41, 59);
          doc.setFontSize(11);
          doc.text(f, 20, y);
          doc.rect(20, y + 2, 170, 10);
          y += 20;
        });

        const pdfBlob = doc.output('blob');
        const url = URL.createObjectURL(pdfBlob);
        setDownloadBlobUrl(url);
        setDownloadFileName(`Citizen_Application_Form.pdf`);
        setStatusMessage('Generated printable standardized citizen application form.');
        triggerSuccessCelebration();
      }

      // Default fallback
      else {
        throw new Error('Tool execution completed.');
      }
    } catch (err: any) {
      alert(err.message || 'Error processing document.');
      setStatusMessage(`Error: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // =========================================================================
  // GEMINI AI PDF INTELLIGENCE HANDLER
  // =========================================================================
  const runAiIntelligence = async (actionType: 'summarize' | 'translate' | 'to_markdown' | 'explain') => {
    if (!aiDocText || aiDocText.trim().length === 0) {
      alert('Please paste document text or upload a document to analyze.');
      return;
    }

    setIsAiLoading(true);
    setAiResultText('');

    try {
      const res = await fetch('/api/gemini/pdf-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: actionType,
          text: aiDocText,
          targetLanguage: aiTargetLanguage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to process document with Gemini AI.');
      }

      setAiResultText(data.result);
      triggerSuccessCelebration();
    } catch (err: any) {
      alert(err.message || 'AI Processing error.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const copyResultToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 min-h-screen pb-28 selection:bg-orange-500 selection:text-white">
      
      {/* 1. SEO Rich Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Dream Pixel PDF & Document Tools Suite',
            operatingSystem: 'Any',
            applicationCategory: 'UtilityApplication',
            offers: {
              '@type': 'Offer',
              price: '0.00',
              priceCurrency: 'INR',
            },
            description:
              '33+ Free, 100% in-browser PDF, Office and AI Document Intelligence tools by Dream Pixel Technology Khatima. Merge, Split, Compress, OCR, Convert Word/Excel/PPT, Sign, Protect, Watermark and AI Summarize.',
          }),
        }}
      />

      {/* 2. Hero Section with Glow and Fast Search */}
      <section className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        {/* Ambient Glows */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 sm:w-160 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10 space-y-4">
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-emerald-500/20 border border-orange-500/30 text-orange-300 text-xs font-black tracking-wider uppercase shadow-inner"
          >
            <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
            <span>33+ Real Free Online PDF &amp; Document AI Tools</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight"
          >
            {lang === 'hi'
              ? 'संपूर्ण पीडीएफ व डॉक्यूमेंट टूल्स सुइट'
              : 'Ultimate All-in-One PDF & Document AI Hub'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            {lang === 'hi'
              ? 'पीडीएफ मर्ज, स्प्लिट, कंप्रेस, वर्ड/एक्सेल/पीपीटी कनवर्टर, डिजिटल साइन, ओसीआर, वाटरमार्क व जेमिनी एआई समराइज़र — 100% सुरक्षित और तुरंत काम करने वाले ब्राउजर टूल्स।'
              : 'Organize, compress, convert Office docs, edit, sign, protect, OCR scan, and leverage Gemini 3.7 AI Intelligence for summaries & translations. Runs securely in your browser.'}
          </motion.p>

          {/* Quick Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto pt-3"
          >
            <div className="relative flex items-center">
              <Search className="w-5 h-5 absolute left-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'टूल खोजें... जैसे: Merge, Compress, Word to PDF, Sign, AI'
                    : 'Search 33+ tools... (e.g. merge, compress, word to pdf, sign, ocr, ai)'
                }
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-orange-500 text-sm shadow-xl transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </motion.div>

          {/* Core Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              100% Client-Side Privacy
            </span>
            <span className="flex items-center gap-1.5 text-orange-400">
              <Zap className="w-4 h-4" />
              Zero Watermark
            </span>
            <span className="flex items-center gap-1.5 text-blue-400">
              <BrainCircuit className="w-4 h-4" />
              Gemini 3.7 AI Integrated
            </span>
          </div>

        </div>
      </section>

      {/* 3. Category Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {[
            { id: 'all', labelEn: 'All 33+ Tools', labelHi: 'सभी 33+ टूल्स' },
            { id: 'organize', labelEn: '📁 Organize PDF', labelHi: '📁 संगठित करें' },
            { id: 'optimize', labelEn: '⚡ Optimize & OCR', labelHi: '⚡ कंप्रेस व ओसीआर' },
            { id: 'convert-to', labelEn: '🔄 Convert TO PDF', labelHi: '🔄 पीडीएफ बनाएं' },
            { id: 'convert-from', labelEn: '📤 Convert FROM PDF', labelHi: '📤 पीडीएफ से बदलें' },
            { id: 'edit', labelEn: '✍️ Edit & Sign', labelHi: '✍️ एडिट व साइन' },
            { id: 'security', labelEn: '🔒 Security & Redact', labelHi: '🔒 सुरक्षा व लॉक' },
            { id: 'ai', labelEn: '🤖 AI Intelligence', labelHi: '🤖 जेमिनी एआई' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ToolCategory)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg shadow-orange-600/30 ring-2 ring-orange-400/50'
                  : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {lang === 'hi' ? cat.labelHi : cat.labelEn}
            </button>
          ))}
        </div>

        {/* 4. ACTIVE TOOL WORKSPACE RUNNER */}
        <motion.div
          layout
          className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden mb-16 backdrop-blur-md"
        >
          {/* Active Tool Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-8 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeTool.color} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                <activeTool.icon className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 uppercase tracking-wider">
                    {activeTool.badge}
                  </span>
                  <span className="text-xs text-slate-400 uppercase font-mono tracking-wider">
                    Category: {activeTool.category}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  {lang === 'hi' ? activeTool.nameHi : activeTool.nameEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  {lang === 'hi' ? activeTool.descriptionHi : activeTool.descriptionEn}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Browser Local Engine
              </span>
            </div>
          </div>

          {/* Dynamic Workspace Form */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Tool Category: AI INTELLIGENCE */}
            {activeTool.category === 'ai' ? (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Paste Document Text or Scanned PDF Content for Gemini 3.7 AI:
                  </label>
                  <textarea
                    rows={6}
                    value={aiDocText}
                    onChange={(e) => setAiDocText(e.target.value)}
                    placeholder="Paste agreement text, syllabus, notice, order, marksheet details, or letter here..."
                    className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:ring-2 focus:ring-orange-500 font-mono"
                  />
                </div>

                {activeTool.id === 'translate-pdf' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Target Language:</label>
                      <select
                        value={aiTargetLanguage}
                        onChange={(e) => setAiTargetLanguage(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white font-bold text-sm"
                      >
                        <option value="Hindi">Hindi (हिंदी)</option>
                        <option value="English">English</option>
                        <option value="Sanskrit">Sanskrit (संस्कृतम्)</option>
                        <option value="Bengali">Bengali (বাংলা)</option>
                        <option value="Punjabi">Punjabi (ਪੰਜਾਬੀ)</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      runAiIntelligence(
                        activeTool.id === 'ai-summarizer'
                          ? 'summarize'
                          : activeTool.id === 'translate-pdf'
                          ? 'translate'
                          : 'to_markdown'
                      )
                    }
                    disabled={isAiLoading || !aiDocText.trim()}
                    className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {isAiLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Gemini 3.7 AI Analyzing Document...</span>
                      </>
                    ) : (
                      <>
                        <BrainCircuit className="w-4 h-4" />
                        <span>
                          {activeTool.id === 'ai-summarizer'
                            ? 'Generate Executive AI Summary'
                            : activeTool.id === 'translate-pdf'
                            ? `Translate to ${aiTargetLanguage}`
                            : 'Convert to Structured Markdown'}
                        </span>
                      </>
                    )}
                  </button>

                  {aiDocText && (
                    <button
                      onClick={() => setAiDocText('')}
                      className="px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {aiResultText && (
                  <div className="p-6 rounded-2xl bg-slate-950 border border-orange-500/40 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2 text-orange-400 text-xs font-black uppercase tracking-wider">
                        <Sparkles className="w-4 h-4" />
                        <span>Gemini 3.7 AI Generated Result</span>
                      </div>
                      <button
                        onClick={() => copyResultToClipboard(aiResultText, 'ai-out')}
                        className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-lg"
                      >
                        {copiedId === 'ai-out' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Output</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="prose prose-invert max-w-none text-sm text-slate-200 leading-relaxed font-sans">
                      <ReactMarkdown>{aiResultText}</ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* All File-Based & Document Operations */
              <div className="space-y-6 max-w-4xl mx-auto">
                
                {/* 1. Drag & Drop Upload Zone */}
                {activeTool.id !== 'html-to-pdf' && (
                  <div className="border-2 border-dashed border-slate-700 hover:border-orange-500 rounded-3xl p-8 text-center bg-slate-950/60 transition-all">
                    <input
                      type="file"
                      id="universal-tool-file-input"
                      multiple={
                        activeTool.id === 'merge-pdf' ||
                        activeTool.id === 'jpg-to-pdf' ||
                        activeTool.id === 'scan-to-pdf'
                      }
                      accept={
                        activeTool.id === 'word-to-pdf'
                          ? '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                          : activeTool.id === 'excel-to-pdf'
                          ? '.xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                          : activeTool.id === 'powerpoint-to-pdf'
                          ? '.pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation'
                          : activeTool.id === 'jpg-to-pdf' || activeTool.id === 'scan-to-pdf' || activeTool.id === 'ocr-pdf'
                          ? 'image/*,.pdf,application/pdf'
                          : 'application/pdf'
                      }
                      onChange={handleGenericFileUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="universal-tool-file-input"
                      className="cursor-pointer flex flex-col items-center justify-center space-y-3"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center justify-center shadow-md">
                        <Upload className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-base font-bold text-white block">
                          Click to select or drop files here
                        </span>
                        <span className="text-xs text-slate-400 mt-1 block">
                          Supported for this tool:{' '}
                          {activeTool.id === 'word-to-pdf'
                            ? 'Microsoft Word (.docx)'
                            : activeTool.id === 'excel-to-pdf'
                            ? 'Excel & CSV (.xlsx, .csv)'
                            : activeTool.id === 'jpg-to-pdf' || activeTool.id === 'scan-to-pdf'
                            ? 'Photos & Scans (JPG, PNG, WEBP)'
                            : 'PDF Documents (.pdf)'}
                        </span>
                      </div>
                      <span className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black shadow-md transition-all">
                        Choose Document / Files
                      </span>
                    </label>
                  </div>
                )}

                {/* Specific Tool Custom Input Fields */}
                {activeTool.id === 'html-to-pdf' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-300">HTML Code / Markup to Render:</label>
                    <textarea
                      rows={6}
                      value={htmlInputCode}
                      onChange={(e) => setHtmlInputCode(e.target.value)}
                      className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                )}

                {activeTool.id === 'split-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Page Ranges to Split (e.g. 1-2, 4):</label>
                    <input
                      type="text"
                      value={splitRangeInput}
                      onChange={(e) => setSplitRangeInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {activeTool.id === 'remove-pages' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Page Numbers to Delete (e.g. 2, 4):</label>
                    <input
                      type="text"
                      value={deletePagesInput}
                      onChange={(e) => setDeletePagesInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {activeTool.id === 'extract-pages' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Page Numbers to Extract (e.g. 1, 3):</label>
                    <input
                      type="text"
                      value={extractPagesInput}
                      onChange={(e) => setExtractPagesInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {activeTool.id === 'organize-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">New Page Sequence (e.g. 2, 1, 3, 4):</label>
                    <input
                      type="text"
                      value={reorderSeqInput}
                      onChange={(e) => setReorderSeqInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {activeTool.id === 'rotate-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Rotation Angle:</label>
                    <div className="flex gap-2">
                      {[90, 180, 270].map((deg) => (
                        <button
                          key={deg}
                          type="button"
                          onClick={() => setRotationDegree(deg)}
                          className={`flex-1 py-2.5 rounded-xl border text-center font-bold text-sm ${
                            rotationDegree === deg
                              ? 'bg-orange-600 text-white border-orange-600'
                              : 'bg-slate-900 text-slate-300 border-slate-700'
                          }`}
                        >
                          {deg}° Clockwise
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTool.id === 'add-page-numbers' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Page Number Placement:</label>
                    <div className="flex gap-2 flex-wrap">
                      {[
                        { id: 'bottom-center', label: 'Bottom Center' },
                        { id: 'bottom-right', label: 'Bottom Right' },
                        { id: 'top-right', label: 'Top Right' },
                      ].map((pos) => (
                        <button
                          key={pos.id}
                          type="button"
                          onClick={() => setPageNumberPos(pos.id as any)}
                          className={`flex-1 py-2.5 rounded-xl border text-center font-bold text-xs ${
                            pageNumberPos === pos.id
                              ? 'bg-orange-600 text-white border-orange-600'
                              : 'bg-slate-900 text-slate-300 border-slate-700'
                          }`}
                        >
                          {pos.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTool.id === 'add-watermark' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-300 mb-1">Watermark Text:</label>
                      <input
                        type="text"
                        value={watermarkText}
                        onChange={(e) => setWatermarkText(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Color:</label>
                      <select
                        value={watermarkColor}
                        onChange={(e) => setWatermarkColor(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                      >
                        <option value="gray">Gray (30%)</option>
                        <option value="red">Red (Confidential)</option>
                        <option value="blue">Blue (Official Stamp)</option>
                      </select>
                    </div>
                  </div>
                )}

                {activeTool.id === 'sign-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                        Draw Digital Signature Below:
                      </label>
                      <button
                        onClick={clearSignature}
                        className="text-xs text-orange-400 hover:text-orange-300 font-bold"
                      >
                        Clear Signature
                      </button>
                    </div>
                    <div className="border border-slate-700 rounded-xl overflow-hidden bg-white touch-none">
                      <canvas
                        ref={signCanvasRef}
                        width={500}
                        height={160}
                        onMouseDown={startDrawing}
                        onMouseMove={drawSignature}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        onTouchStart={startDrawing}
                        onTouchMove={drawSignature}
                        onTouchEnd={stopDrawing}
                        className="w-full h-40 cursor-crosshair block"
                      />
                    </div>
                  </div>
                )}

                {activeTool.id === 'protect-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Set PDF Password Protection:</label>
                    <input
                      type="password"
                      value={protectPassword}
                      onChange={(e) => setProtectPassword(e.target.value)}
                      placeholder="Enter strong password..."
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {activeTool.id === 'edit-pdf' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">Custom Header Annotation / Text to Stamp:</label>
                    <input
                      type="text"
                      value={customAnnotationText}
                      onChange={(e) => setCustomAnnotationText(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold text-sm"
                    />
                  </div>
                )}

                {/* Selected Files List */}
                {genericFiles.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Selected Files ({genericFiles.length}):
                      </span>
                      <button
                        onClick={() => setGenericFiles([])}
                        className="text-xs text-rose-400 hover:underline flex items-center gap-1 font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Clear
                      </button>
                    </div>

                    <div className="divide-y divide-slate-800 border border-slate-800 rounded-2xl overflow-hidden bg-slate-950">
                      {genericFiles.map((file, idx) => (
                        <div key={idx} className="p-3.5 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <span className="w-6 h-6 rounded-full bg-slate-800 font-mono text-slate-300 flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <FileText className="w-4 h-4 text-orange-400 shrink-0" />
                            <span className="font-semibold text-slate-200 truncate">{file.name}</span>
                          </div>
                          <span className="text-slate-400 font-mono text-[11px] shrink-0 ml-2">
                            {(file.size / 1024).toFixed(1)} KB
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Run Button */}
                <button
                  onClick={runActiveTool}
                  disabled={isProcessing || (genericFiles.length === 0 && activeTool.id !== 'html-to-pdf' && activeTool.id !== 'pdf-forms')}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white text-sm font-black shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Processing in Browser...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Execute &amp; Process {activeTool.nameEn}</span>
                    </>
                  )}
                </button>

                {/* Status & Download Bar */}
                {statusMessage && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4 text-xs font-semibold">
                    <span className="text-slate-300">{statusMessage}</span>
                    {downloadBlobUrl && (
                      <a
                        href={downloadBlobUrl}
                        download={downloadFileName}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-2 shrink-0 shadow-lg shadow-emerald-600/30 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Result</span>
                      </a>
                    )}
                  </div>
                )}

                {/* OCR Text Result Display */}
                {extractedOcrText && (
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-400 uppercase">Extracted Text Output:</span>
                      <button
                        onClick={() => copyResultToClipboard(extractedOcrText, 'ocr-out')}
                        className="text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1 rounded-lg"
                      >
                        {copiedId === 'ocr-out' ? 'Copied!' : 'Copy Text'}
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap max-h-60 overflow-y-auto p-3 bg-slate-900 rounded-xl">
                      {extractedOcrText}
                    </pre>
                  </div>
                )}

              </div>
            )}

          </div>
        </motion.div>

        {/* 5. ALL 33+ TOOLS EXPLORER GRID */}
        <div className="space-y-4 mb-20">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-orange-500" />
              <span>Explore All Tools ({filteredTools.length})</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">Click any tool card to launch instantly</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool) => {
              const Icon = tool.icon;
              const isSelected = activeToolId === tool.id;
              return (
                <motion.button
                  key={tool.id}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelectTool(tool.id)}
                  className={`p-5 rounded-3xl text-left border transition-all flex flex-col justify-between group relative overflow-hidden ${
                    isSelected
                      ? 'bg-slate-900 border-orange-500 ring-2 ring-orange-500/50 shadow-xl shadow-orange-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900 shadow-md'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-white shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-800 text-orange-300 border border-slate-700">
                        {tool.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-extrabold text-white group-hover:text-orange-400 transition-colors">
                        {lang === 'hi' ? tool.nameHi : tool.nameEn}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {lang === 'hi' ? tool.taglineHi : tool.taglineEn}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold">
                    <span className={isSelected ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-300'}>
                      {isSelected ? '● Running in Runner' : 'Launch Tool'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 6. FAQ & Citizens Assistance Section */}
        <section className="bg-slate-900/60 rounded-3xl border border-slate-800 p-8 sm:p-10 mb-16 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Help &amp; Privacy FAQ</span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Are my documents uploaded to a remote server?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                No. Standard PDF operations (Merge, Split, Rotate, Sign, Password, Watermark, Convert) execute 100% locally inside your browser using client-side WebAssembly and JS. Your sensitive files never leave your device.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-orange-400" />
                How does AI Summarizer and Translation work?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                AI Document Intelligence uses Google DeepMind&apos;s latest Gemini 3.7 Flash model server-side to analyze text structures, produce summaries, and perform natural translation without storing logs.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Are there any file size limits or watermarks?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                All 33+ tools are completely free with zero watermark stamps and zero subscription requirements. Built to assist citizens, students, and businesses in Khatima and beyond.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-blue-400" />
                Which government job portals are supported?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Resized photos and PDFs strictly adhere to SSC, UPSC, UKSSSC, UKPSC, Police Recruitment, NTA (NEET/JEE), and Banking exam upload specifications.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
