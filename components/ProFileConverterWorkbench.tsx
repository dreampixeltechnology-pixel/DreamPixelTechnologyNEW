'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import jsPDF from 'jspdf';
import { PDFDocument } from 'pdf-lib';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  RefreshCw,
  FileText,
  Image as ImageIcon,
  Download,
  Upload,
  Sparkles,
  CheckCircle2,
  FileStack,
  FileSpreadsheet,
  Layers,
  Settings2,
  Trash2,
  Copy,
  Check
} from 'lucide-react';

interface ProFileConverterWorkbenchProps {
  onSuccess?: () => void;
}

export default function ProFileConverterWorkbench({ onSuccess }: ProFileConverterWorkbenchProps) {
  const { lang } = useLanguage();

  const [activeTab, setActiveTab] = useState<'img-to-format' | 'txt-to-pdf' | 'csv-to-pdf' | 'pdf-to-img'>('img-to-format');

  // Tab 1: Universal Image Converter State
  const [sourceImg, setSourceImg] = useState<{ file: File; url: string; name: string } | null>(null);
  const [targetImgFormat, setTargetImgFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf'>('image/jpeg');
  const [imgQuality, setImgQuality] = useState<number>(0.92);
  const [convertedImgResult, setConvertedImgResult] = useState<{ url: string; name: string; size: string } | null>(null);
  const [isImgConverting, setIsImgConverting] = useState<boolean>(false);

  // Tab 2: Text to PDF State
  const [docTitle, setDocTitle] = useState<string>('Official Document / Citizen Application');
  const [textContent, setTextContent] = useState<string>(
    'सेवा में,\nश्रीमान तहसीलदार महोदय,\nतहसील खटीमा, जनपद उधम सिंह नगर।\n\nविषय: आय प्रमाण पत्र निर्गत करने के संबंध में।\n\nमहोदय,\nसविनय निवेदन है कि प्रार्थी/प्रार्थिनी खटीमा क्षेत्र का स्थाई निवासी है। प्रार्थी को उच्च शिक्षा छात्रवृत्ति हेतु आय प्रमाण पत्र की आवश्यकता है। परिवार की समस्त स्रोतों से कुल वार्षिक आय ₹90,000/- मात्र है।\n\nअतः श्रीमान जी से सादर प्रार्थना है कि प्रार्थी के पक्ष में आय प्रमाण पत्र जारी करने की कृपा करें।\n\nदिनांक: 25/02/2026\nप्रार्थी:\nनाम: प्रार्थी का नाम\nपता: वार्ड नं. 04, खटीमा\nमोबाइल: 9876543210'
  );
  const [fontSize, setFontSize] = useState<number>(12);
  const [lineSpacing, setLineSpacing] = useState<number>(7);
  const [isGeneratingDocPdf, setIsGeneratingDocPdf] = useState<boolean>(false);

  // Tab 3: CSV to Table PDF
  const [csvContent, setCsvContent] = useState<string>(
    'S.No, Service Name, Official Fee, Processing Time, Department\n1, Income Certificate, ₹50, 3-7 Days, Tehsil Khatima\n2, Domicile (Mool Niwas), ₹50, 5-7 Days, Tehsil Khatima\n3, Caste Certificate, ₹50, 5-7 Days, Tehsil Khatima\n4, PVC Smart Card, ₹50, 5 Minutes, Dream Pixel Khatima\n5, Passport Photo (8 Pcs), ₹40, 5 Minutes, Dream Pixel Studio'
  );
  const [tableTitle, setTableTitle] = useState<string>('Cyber Cafe Rates & eDistrict Services Summary');

  // Tab 4: PDF to Image State
  const [pdfFile, setPdfFile] = useState<{ file: File; name: string; pageCount: number } | null>(null);
  const [isExtractingPdf, setIsExtractingPdf] = useState<boolean>(false);

  const triggerCelebration = () => {
    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } });
    } catch {}
    if (onSuccess) onSuccess();
  };

  // Convert Image Format
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSourceImg({
        file,
        url: URL.createObjectURL(file),
        name: file.name,
      });
      setConvertedImgResult(null);
    }
  };

  const handleConvertImage = async () => {
    if (!sourceImg) return;
    setIsImgConverting(true);

    try {
      if (targetImgFormat === 'application/pdf') {
        // Convert image directly to high-res PDF
        const img = new Image();
        img.src = sourceImg.url;
        await new Promise((res) => { img.onload = res; });

        const doc = new jsPDF({
          orientation: img.width > img.height ? 'landscape' : 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const pageW = img.width > img.height ? 297 : 210;
        const pageH = img.width > img.height ? 210 : 297;
        const margin = 10;
        const maxW = pageW - margin * 2;
        const maxH = pageH - margin * 2;

        let finalW = maxW;
        let finalH = (img.height * maxW) / img.width;
        if (finalH > maxH) {
          finalH = maxH;
          finalW = (img.width * maxH) / img.height;
        }

        const posX = (pageW - finalW) / 2;
        const posY = (pageH - finalH) / 2;

        doc.addImage(sourceImg.url, 'JPEG', posX, posY, finalW, finalH);
        doc.save(`${sourceImg.name.split('.')[0]}_Converted.pdf`);
        triggerCelebration();
      } else {
        // Canvas format transformation
        const img = new Image();
        img.src = sourceImg.url;
        await new Promise((res) => { img.onload = res; });

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (targetImgFormat === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);

        const dataUrl = canvas.toDataURL(targetImgFormat, imgQuality);
        const ext = targetImgFormat === 'image/jpeg' ? 'jpg' : targetImgFormat === 'image/png' ? 'png' : 'webp';
        const outName = `${sourceImg.name.split('.')[0]}_Converted.${ext}`;

        setConvertedImgResult({
          url: dataUrl,
          name: outName,
          size: `${Math.round((dataUrl.length * 3) / 4 / 1024)} KB`,
        });
        triggerCelebration();
      }
    } catch (err) {
      console.error(err);
      alert('Error converting file.');
    } finally {
      setIsImgConverting(false);
    }
  };

  // Convert Text to PDF
  const handleGenerateTextPdf = () => {
    setIsGeneratingDocPdf(true);
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageW = 210;
      const margin = 20;
      const contentW = pageW - margin * 2;

      // Header border
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.5);
      doc.rect(10, 10, 190, 277);

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(30, 41, 59);
      doc.text(docTitle, pageW / 2, 25, { align: 'center' });

      // Divider
      doc.setDrawColor(234, 88, 12);
      doc.setLineWidth(1);
      doc.line(margin, 30, pageW - margin, 30);

      // Body text
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(fontSize);
      doc.setTextColor(51, 65, 85);

      const splitLines = doc.splitTextToSize(textContent, contentW);
      let currentY = 40;

      splitLines.forEach((line: string) => {
        if (currentY > 265) {
          doc.addPage();
          doc.setDrawColor(220, 220, 220);
          doc.rect(10, 10, 190, 277);
          currentY = 25;
        }
        doc.text(line, margin, currentY);
        currentY += lineSpacing;
      });

      // Footer
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184);
      doc.text('Generated via Dream Pixel Technology Pro File Converter', pageW / 2, 280, { align: 'center' });

      doc.save(`${docTitle.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
      triggerCelebration();
    } catch (err) {
      console.error(err);
      alert('Error creating PDF.');
    } finally {
      setIsGeneratingDocPdf(false);
    }
  };

  // Convert CSV to PDF Table
  const handleGenerateCsvPdf = () => {
    try {
      const rows = csvContent
        .trim()
        .split('\n')
        .map((r) => r.split(',').map((c) => c.trim()));
      if (rows.length === 0) return;

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageW = 210;
      const margin = 15;
      const colCount = rows[0].length;
      const colWidth = (pageW - margin * 2) / colCount;

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(15, 23, 42);
      doc.text(tableTitle, pageW / 2, 20, { align: 'center' });

      let currentY = 30;

      // Header Row
      doc.setFillColor(249, 115, 22);
      doc.rect(margin, currentY, pageW - margin * 2, 8, 'F');
      doc.setFontSize(9);
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');

      rows[0].forEach((header, idx) => {
        doc.text(header, margin + idx * colWidth + 2, currentY + 5.5);
      });

      currentY += 8;

      // Data Rows
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 41, 59);

      for (let r = 1; r < rows.length; r++) {
        if (currentY > 270) {
          doc.addPage();
          currentY = 20;
        }

        const isEven = r % 2 === 0;
        if (isEven) {
          doc.setFillColor(248, 250, 252);
          doc.rect(margin, currentY, pageW - margin * 2, 7, 'F');
        }

        doc.setDrawColor(226, 232, 240);
        doc.rect(margin, currentY, pageW - margin * 2, 7, 'S');

        rows[r].forEach((cell, idx) => {
          doc.text(cell || '', margin + idx * colWidth + 2, currentY + 5);
        });

        currentY += 7;
      }

      doc.save(`${tableTitle.replace(/\s+/g, '_')}_Table.pdf`);
      triggerCelebration();
    } catch (err) {
      console.error(err);
      alert('Error generating table PDF.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* 1. Sub-Tab Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
        {[
          { id: 'img-to-format', nameEn: 'Universal Image Converter', nameHi: 'इमेज कनवर्टर (JPG/PNG/WEBP)', icon: ImageIcon },
          { id: 'txt-to-pdf', nameEn: 'Text / Notes to PDF', nameHi: 'टेक्स्ट/नोट्स से PDF', icon: FileText },
          { id: 'csv-to-pdf', nameEn: 'CSV / Table to PDF', nameHi: 'टेबल/CSV से PDF', icon: FileSpreadsheet },
          { id: 'pdf-to-img', nameEn: 'PDF to Image Pages', nameHi: 'PDF से फोटो (JPG/PNG)', icon: FileStack },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center justify-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="truncate">{lang === 'hi' ? tab.nameHi : tab.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: UNIVERSAL IMAGE CONVERTER ================= */}
      {activeTab === 'img-to-format' && (
        <div className="space-y-6">
          {!sourceImg ? (
            <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-12 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
              <input
                type="file"
                id="pro-img-upload"
                accept="image/*,.webp,.svg,.bmp"
                onChange={handleImageUpload}
                className="hidden"
              />
              <label
                htmlFor="pro-img-upload"
                className="cursor-pointer flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-base font-bold text-slate-900 block">
                    {lang === 'hi' ? 'कन्वर्ट करने हेतु कोई भी फोटो चुनें' : 'Choose Any Image to Convert'}
                  </span>
                  <span className="text-xs text-slate-500 mt-1 block">
                    {lang === 'hi' ? '(JPG, PNG, WEBP, SVG, BMP फॉर्मेट सपोर्टेड)' : '(Supports JPG, PNG, WEBP, SVG, and BMP files)'}
                  </span>
                </div>
                <span className="px-6 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                  {lang === 'hi' ? 'फोटो चुनें' : 'Select Image File'}
                </span>
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              {/* Left Column: Image Preview */}
              <div className="space-y-3 flex flex-col items-center justify-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                <img
                  src={sourceImg.url}
                  alt="Source"
                  className="max-h-60 max-w-full object-contain rounded-lg shadow-xs"
                />
                <span className="text-xs font-mono font-bold text-slate-700 truncate max-w-xs">
                  {sourceImg.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSourceImg(null);
                    setConvertedImgResult(null);
                  }}
                  className="text-xs text-red-600 font-bold hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'फाइल हटाएं' : 'Remove File'}</span>
                </button>
              </div>

              {/* Right Column: Output Controls */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    {lang === 'hi' ? 'लक्ष्य फॉर्मेट चुनें (Target Format):' : 'Choose Target Format:'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'image/jpeg', name: 'JPG / JPEG (Standard)' },
                      { id: 'image/png', name: 'PNG (Lossless / Transparent)' },
                      { id: 'image/webp', name: 'WEBP (Ultra Fast Web)' },
                      { id: 'application/pdf', name: 'PDF (Printable Doc)' },
                    ].map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setTargetImgFormat(fmt.id as any)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                          targetImgFormat === fmt.id
                            ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {fmt.name}
                      </button>
                    ))}
                  </div>
                </div>

                {targetImgFormat !== 'application/pdf' && (
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>{lang === 'hi' ? 'कंप्रेशन क्वालिटी:' : 'Output Quality:'}</span>
                      <span className="text-orange-600 font-mono">{Math.round(imgQuality * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="1.0"
                      step="0.05"
                      value={imgQuality}
                      onChange={(e) => setImgQuality(Number(e.target.value))}
                      className="w-full accent-orange-600"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleConvertImage}
                  disabled={isImgConverting}
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isImgConverting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{lang === 'hi' ? 'कन्वर्ट हो रहा है...' : 'Converting...'}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>{lang === 'hi' ? 'फाइल कन्वर्ट करें' : 'Convert File Now'}</span>
                    </>
                  )}
                </button>

                {convertedImgResult && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-emerald-800 block flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{lang === 'hi' ? 'कन्वर्जन सफल!' : 'Conversion Successful!'}</span>
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {convertedImgResult.name} ({convertedImgResult.size})
                      </span>
                    </div>
                    <a
                      href={convertedImgResult.url}
                      download={convertedImgResult.name}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'डाउनलोड' : 'Download'}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: TEXT TO PDF ================= */}
      {activeTab === 'txt-to-pdf' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'hi' ? 'दस्तावेज का शीर्षक (Document Title):' : 'Document Title:'}
              </label>
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'hi' ? 'फॉन्ट साइज:' : 'Font Size:'}
                </label>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                >
                  <option value={10}>10 pt (Dense)</option>
                  <option value={12}>12 pt (Standard Official)</option>
                  <option value={14}>14 pt (Large Print)</option>
                  <option value={16}>16 pt (Extra Large)</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'hi' ? 'लाइन स्पेसिंग:' : 'Line Spacing:'}
                </label>
                <select
                  value={lineSpacing}
                  onChange={(e) => setLineSpacing(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                >
                  <option value={5}>Tight (5mm)</option>
                  <option value={7}>Normal (7mm)</option>
                  <option value={9}>Spacious (9mm)</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {lang === 'hi' ? 'टेक्स्ट / प्रार्थना पत्र / नोट्स विवरण:' : 'Text / Letter / Notes Content:'}
            </label>
            <textarea
              rows={8}
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Type or paste your text here..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 leading-relaxed"
            />
          </div>

          <button
            type="button"
            onClick={handleGenerateTextPdf}
            disabled={isGeneratingDocPdf || !textContent.trim()}
            className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'hi' ? 'A4 फॉर्मेटेड PDF बनाएं व डाउनलोड करें' : 'Generate & Download A4 PDF'}</span>
          </button>
        </div>
      )}

      {/* ================= TAB 3: CSV / TABLE TO PDF ================= */}
      {activeTab === 'csv-to-pdf' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {lang === 'hi' ? 'टेबल का शीर्षक (Table Title):' : 'Table Heading:'}
            </label>
            <input
              type="text"
              value={tableTitle}
              onChange={(e) => setTableTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {lang === 'hi' ? 'कॉमा सेपरेटेड डाटा (CSV Format):' : 'CSV Data (Comma Separated Values):'}
            </label>
            <textarea
              rows={7}
              value={csvContent}
              onChange={(e) => setCsvContent(e.target.value)}
              placeholder="Header 1, Header 2, Header 3\nValue 1, Value 2, Value 3"
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 leading-relaxed"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">
              {lang === 'hi'
                ? 'पहली लाइन हेडिंग मानी जाएगी। प्रत्येक कॉलम को कॉमा (,) से अलग करें।'
                : 'The first line will be treated as the table header row. Separate each cell with a comma.'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleGenerateCsvPdf}
            disabled={!csvContent.trim()}
            className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'hi' ? 'टेबल PDF बनाएं व डाउनलोड करें' : 'Generate Clean Table PDF'}</span>
          </button>
        </div>
      )}

      {/* ================= TAB 4: PDF TO IMAGE PAGES ================= */}
      {activeTab === 'pdf-to-img' && (
        <div className="border-2 border-dashed border-slate-300 rounded-3xl p-8 sm:p-12 text-center bg-slate-50/70 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-xs">
            <FileStack className="w-8 h-8" />
          </div>
          <div>
            <span className="text-base font-bold text-slate-900 block">
              {lang === 'hi' ? 'पीडीएफ से पेज एक्सट्रेक्टर' : 'PDF to Image Extractor'}
            </span>
            <span className="text-xs text-slate-500 mt-1 block max-w-md mx-auto">
              {lang === 'hi'
                ? 'पीडीएफ से पेजों को अलग करने के लिए हमारे समर्पित "PDF Page Splitter" या "Universal Image Converter" का उपयोग करें।'
                : 'Need to extract individual pages from a PDF? Use our PDF Splitter or Universal Image Converter for high-DPI output.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('img-to-format')}
            className="px-6 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            <span>{lang === 'hi' ? 'इमेज कनवर्टर खोलें' : 'Open Image Converter'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
