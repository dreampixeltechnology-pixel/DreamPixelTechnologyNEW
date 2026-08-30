'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  CreditCard,
  Upload,
  Download,
  Printer,
  Sparkles,
  Scissors,
  CheckCircle2,
  Trash2,
  Sliders,
  Layers,
  RefreshCw,
  Eye,
  FileBadge
} from 'lucide-react';

interface ProIdCardPrinterWorkbenchProps {
  onSuccess?: () => void;
}

export default function ProIdCardPrinterWorkbench({ onSuccess }: ProIdCardPrinterWorkbenchProps) {
  const { lang } = useLanguage();

  const [frontSide, setFrontSide] = useState<{ file: File; url: string } | null>(null);
  const [backSide, setBackSide] = useState<{ file: File; url: string } | null>(null);

  const [cardPreset, setCardPreset] = useState<'aadhaar' | 'pan' | 'voter' | 'ayushman' | 'license' | 'custom'>('aadhaar');
  const [paperLayout, setPaperLayout] = useState<'4x6-dual' | 'a4-sheet' | 'single-cr80'>('4x6-dual');
  const [enhanceLamination, setEnhanceLamination] = useState<boolean>(true);
  const [showCropGuides, setShowCropGuides] = useState<boolean>(true);
  const [roundCornerGuide, setRoundCornerGuide] = useState<boolean>(true);

  const [sheetResultUrl, setSheetResultUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const triggerCelebration = () => {
    try {
      confetti({ particleCount: 50, spread: 65, origin: { y: 0.65 } });
    } catch {}
    if (onSuccess) onSuccess();
  };

  const handleFrontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFrontSide({
        file,
        url: URL.createObjectURL(file),
      });
      setSheetResultUrl(null);
    }
  };

  const handleBackUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBackSide({
        file,
        url: URL.createObjectURL(file),
      });
      setSheetResultUrl(null);
    }
  };

  // Helper to draw rounded rectangle
  const drawRoundedRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number
  ) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  const handleGeneratePvcSheet = async () => {
    if (!frontSide) return;
    setIsGenerating(true);

    try {
      // 1. Load Front Image
      const frontImg = new Image();
      frontImg.src = frontSide.url;
      await new Promise((res) => { frontImg.onload = res; });

      // 2. Load Back Image (if provided)
      let backImg: HTMLImageElement | null = null;
      if (backSide) {
        const loadedBack = new Image();
        loadedBack.src = backSide.url;
        await new Promise((res) => { loadedBack.onload = res; });
        backImg = loadedBack;
      }

      // CR80 exact physical specification: 85.60 mm x 53.98 mm
      // At 300 DPI: Width = 1011 px, Height = 638 px
      const cardW = 1011;
      const cardH = 638;
      const cornerRadius = 38; // approx 3.18mm at 300 DPI

      if (paperLayout === 'single-cr80') {
        const canvas = document.createElement('canvas');
        canvas.width = cardW;
        canvas.height = cardH;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cardW, cardH);

        if (enhanceLamination) {
          ctx.filter = 'contrast(108%) brightness(103%) saturate(106%)';
        }

        if (roundCornerGuide) {
          ctx.save();
          drawRoundedRect(ctx, 0, 0, cardW, cardH, cornerRadius);
          ctx.clip();
          ctx.drawImage(frontImg, 0, 0, cardW, cardH);
          ctx.restore();
        } else {
          ctx.drawImage(frontImg, 0, 0, cardW, cardH);
        }

        const dataUrl = canvas.toDataURL('image/jpeg', 0.98);
        setSheetResultUrl(dataUrl);
        setIsGenerating(false);
        triggerCelebration();
        return;
      }

      // 4x6 Photo Sheet (1800 x 1200 px @ 300 DPI) or A4 (2480 x 3508 px @ 300 DPI)
      const is4x6 = paperLayout === '4x6-dual';
      const sheetW = is4x6 ? 1800 : 2480;
      const sheetH = is4x6 ? 1200 : 3508;

      const sheetCanvas = document.createElement('canvas');
      sheetCanvas.width = sheetW;
      sheetCanvas.height = sheetH;
      const sCtx = sheetCanvas.getContext('2d');
      if (!sCtx) return;

      // Pure white paper background
      sCtx.fillStyle = '#ffffff';
      sCtx.fillRect(0, 0, sheetW, sheetH);

      if (is4x6) {
        // Layout 2 cards (Front & Back) stacked vertically or side-by-side on 4x6
        // Scale cards slightly to fit comfortable print margins
        const printCardW = 980;
        const printCardH = 520;
        const gapY = 50;
        const startX = (sheetW - printCardW) / 2;
        const startY = (sheetH - (printCardH * 2 + gapY)) / 2;

        const drawCardOnSheet = (img: HTMLImageElement, posX: number, posY: number, label: string) => {
          sCtx.save();
          if (enhanceLamination) {
            sCtx.filter = 'contrast(108%) brightness(103%) saturate(106%)';
          }

          if (roundCornerGuide) {
            drawRoundedRect(sCtx, posX, posY, printCardW, printCardH, 30);
            sCtx.clip();
            sCtx.drawImage(img, posX, posY, printCardW, printCardH);
          } else {
            sCtx.drawImage(img, posX, posY, printCardW, printCardH);
          }
          sCtx.restore();

          // Scissor Crop Mark Outline
          if (showCropGuides) {
            sCtx.strokeStyle = '#94A3B8';
            sCtx.lineWidth = 1.5;
            sCtx.setLineDash([6, 6]);
            sCtx.strokeRect(posX - 2, posY - 2, printCardW + 4, printCardH + 4);
            sCtx.setLineDash([]);

            // Label tag
            sCtx.fillStyle = '#64748B';
            sCtx.font = 'bold 16px Arial, sans-serif';
            sCtx.fillText(label, posX + 10, posY - 8);
          }
        };

        // Front
        drawCardOnSheet(frontImg, startX, startY, 'FRONT SIDE (CR80 PVC)');

        // Back (if provided, or mirror dummy)
        if (backImg) {
          drawCardOnSheet(backImg, startX, startY + printCardH + gapY, 'BACK SIDE (CR80 PVC)');
        } else {
          // Placeholder back
          sCtx.strokeStyle = '#E2E8F0';
          sCtx.lineWidth = 2;
          sCtx.strokeRect(startX, startY + printCardH + gapY, printCardW, printCardH);
          sCtx.fillStyle = '#94A3B8';
          sCtx.font = 'bold 20px Arial, sans-serif';
          sCtx.textAlign = 'center';
          sCtx.fillText('Upload Back Side Image to fill', startX + printCardW / 2, startY + printCardH + gapY + printCardH / 2);
          sCtx.textAlign = 'left';
        }

        // Header watermark
        sCtx.fillStyle = '#94A3B8';
        sCtx.font = '14px Arial, sans-serif';
        sCtx.fillText('Dream Pixel Technology — Smart CR80 PVC Card Sheet (300 DPI HD)', 40, sheetH - 25);
      } else {
        // A4 Layout (Fits multiple cards)
        const printCardW = 980;
        const printCardH = 618;
        const startX = (sheetW - printCardW) / 2;

        const drawCardA4 = (img: HTMLImageElement, posY: number, label: string) => {
          sCtx.save();
          if (enhanceLamination) {
            sCtx.filter = 'contrast(108%) brightness(103%) saturate(106%)';
          }
          sCtx.drawImage(img, startX, posY, printCardW, printCardH);
          sCtx.restore();

          if (showCropGuides) {
            sCtx.strokeStyle = '#94A3B8';
            sCtx.lineWidth = 1.5;
            sCtx.setLineDash([6, 6]);
            sCtx.strokeRect(startX - 2, posY - 2, printCardW + 4, printCardH + 4);
            sCtx.setLineDash([]);
            sCtx.fillStyle = '#64748B';
            sCtx.font = 'bold 18px Arial, sans-serif';
            sCtx.fillText(label, startX, posY - 10);
          }
        };

        drawCardA4(frontImg, 200, 'FRONT SIDE');
        if (backImg) {
          drawCardA4(backImg, 900, 'BACK SIDE');
        }
      }

      const sheetDataUrl = sheetCanvas.toDataURL('image/jpeg', 0.95);
      setSheetResultUrl(sheetDataUrl);
      triggerCelebration();
    } catch (err) {
      console.error(err);
      alert('Error formatting PVC ID card sheet.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadJpg = () => {
    if (!sheetResultUrl) return;
    const a = document.createElement('a');
    a.href = sheetResultUrl;
    a.download = `Smart_PVC_Card_${cardPreset}_${paperLayout}_${Date.now()}.jpg`;
    a.click();
    triggerCelebration();
  };

  const handleDownloadPdf = () => {
    if (!sheetResultUrl) return;
    const isA4 = paperLayout === 'a4-sheet';
    const isSingle = paperLayout === 'single-cr80';

    let format: any = isA4 ? 'a4' : [101.6, 152.4];
    let orientation: 'portrait' | 'landscape' = isA4 ? 'portrait' : 'landscape';

    if (isSingle) {
      format = [53.98, 85.6];
      orientation = 'landscape';
    }

    const doc = new jsPDF({
      orientation,
      unit: 'mm',
      format,
    });

    const pageW = isA4 ? 210 : isSingle ? 85.6 : 152.4;
    const pageH = isA4 ? 297 : isSingle ? 53.98 : 101.6;

    doc.addImage(sheetResultUrl, 'JPEG', 0, 0, pageW, pageH);
    doc.save(`Printable_PVC_Card_${cardPreset}_${Date.now()}.pdf`);
    triggerCelebration();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* 1. Card Preset Selector */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
        <label className="block text-xs font-bold text-slate-800">
          {lang === 'hi' ? '1. पहचान पत्र प्रकार चुनें (ID Card Preset):' : '1. Select ID Card Type Preset:'}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {[
            { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड' },
            { id: 'pan', nameEn: 'PAN Card', nameHi: 'पैन कार्ड' },
            { id: 'voter', nameEn: 'Voter ID (EPIC)', nameHi: 'वोटर पहचान पत्र' },
            { id: 'ayushman', nameEn: 'Ayushman Card', nameHi: 'आयुष्मान कार्ड' },
            { id: 'license', nameEn: 'Driving License', nameHi: 'ड्राइविंग लाइसेंस' },
            { id: 'custom', nameEn: 'Student / Office ID', nameHi: 'स्कूल/ऑफिस आईडी' },
          ].map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setCardPreset(preset.id as any)}
              className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                cardPreset === preset.id
                  ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {lang === 'hi' ? preset.nameHi : preset.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Upload Front and Back Sides */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Front Side Upload */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs text-center space-y-3 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold mb-3">
              <CreditCard className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'सामने का भाग (Front Side)' : 'Front Side Image'}</span>
            </div>

            {frontSide ? (
              <div className="space-y-3">
                <img
                  src={frontSide.url}
                  alt="Front Side"
                  className="max-h-48 mx-auto object-contain rounded-xl border border-slate-200 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setFrontSide(null)}
                  className="text-xs text-red-600 font-bold hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'हटाएं' : 'Remove'}</span>
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:border-orange-500 transition-all">
                <input
                  type="file"
                  id="pvc-front-upload"
                  accept="image/*"
                  onChange={handleFrontUpload}
                  className="hidden"
                />
                <label
                  htmlFor="pvc-front-upload"
                  className="cursor-pointer flex flex-col items-center justify-center space-y-2"
                >
                  <Upload className="w-8 h-8 text-orange-600" />
                  <span className="text-xs font-bold text-slate-800">
                    {lang === 'hi' ? 'कार्ड का Front भाग अपलोड करें' : 'Upload Front Side'}
                  </span>
                  <span className="text-[10px] text-slate-500">JPG, PNG, Snapshot</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Back Side Upload */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs text-center space-y-3 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-3">
              <CreditCard className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पीछे का भाग (Back Side - ऐच्छिक)' : 'Back Side Image (Optional)'}</span>
            </div>

            {backSide ? (
              <div className="space-y-3">
                <img
                  src={backSide.url}
                  alt="Back Side"
                  className="max-h-48 mx-auto object-contain rounded-xl border border-slate-200 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setBackSide(null)}
                  className="text-xs text-red-600 font-bold hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'हटाएं' : 'Remove'}</span>
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:border-orange-500 transition-all">
                <input
                  type="file"
                  id="pvc-back-upload"
                  accept="image/*"
                  onChange={handleBackUpload}
                  className="hidden"
                />
                <label
                  htmlFor="pvc-back-upload"
                  className="cursor-pointer flex flex-col items-center justify-center space-y-2"
                >
                  <Upload className="w-8 h-8 text-slate-500" />
                  <span className="text-xs font-bold text-slate-800">
                    {lang === 'hi' ? 'कार्ड का Back भाग अपलोड करें' : 'Upload Back Side'}
                  </span>
                  <span className="text-[10px] text-slate-500">JPG, PNG, Snapshot</span>
                </label>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Output Options & Sheet Layout */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Paper Size */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              {lang === 'hi' ? '2. प्रिंटेबल शीट साइज:' : '2. Output Sheet Format:'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '4x6-dual', nameEn: '4x6 Photo (Dual Side)', nameHi: '4x6 फोटो शीट' },
                { id: 'a4-sheet', nameEn: 'A4 Page (Multi-card)', nameHi: 'A4 शीट' },
                { id: 'single-cr80', nameEn: 'CR80 Single (85.6x54mm)', nameHi: 'CR80 सिंगल' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaperLayout(p.id as any)}
                  className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                    paperLayout === p.id
                      ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lang === 'hi' ? p.nameHi : p.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="flex flex-col justify-center space-y-2.5">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={enhanceLamination}
                onChange={(e) => setEnhanceLamination(e.target.checked)}
                className="w-4 h-4 accent-orange-600 rounded"
              />
              <span>{lang === 'hi' ? 'पीवीसी लैमिनेशन एचडी शार्पनेस फिल्टर' : 'PVC Thermal Lamination HD Sharpness Boost'}</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={showCropGuides}
                onChange={(e) => setShowCropGuides(e.target.checked)}
                className="w-4 h-4 accent-orange-600 rounded"
              />
              <span>{lang === 'hi' ? 'कैंची कटिंग गाइड व क्रॉप मार्क्स दिखाएं' : 'Show Scissor Cutting Crop Marks'}</span>
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGeneratePvcSheet}
          disabled={!frontSide || isGenerating}
          className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>{lang === 'hi' ? 'कार्ड शीट तैयार हो रही है...' : 'Generating CR80 Sheet...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'hi' ? 'पीवीसी स्मार्ट कार्ड शीट तैयार करें' : 'Generate Smart PVC ID Card Sheet'}</span>
            </>
          )}
        </button>
      </div>

      {/* 4. Output Results Preview */}
      {sheetResultUrl && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 rounded-2xl p-6 text-white space-y-5"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'hi' ? 'स्मार्ट पीवीसी कार्ड शीट तैयार है!' : 'Smart PVC Card Sheet Ready (300 DPI)'}</span>
              </h4>
              <span className="text-xs text-slate-400">
                {lang === 'hi' ? 'असली CR80 85.6 x 54mm साइज व कटिंग गाइड के साथ।' : 'Standard CR80 85.6 x 54 mm dimensions with crop guides.'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadJpg}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'hi' ? 'JPG शीट डाउनलोड' : 'Download JPG'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'hi' ? 'प्रिंटेबल PDF' : 'Print PDF'}</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl flex items-center justify-center overflow-auto max-h-96">
            <img
              src={sheetResultUrl}
              alt="PVC Card Sheet"
              className="max-h-80 object-contain rounded shadow-lg border border-slate-800"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
