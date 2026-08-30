'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  Camera,
  Upload,
  Download,
  Printer,
  Sparkles,
  RefreshCw,
  Sliders,
  CheckCircle2,
  Trash2,
  Calendar,
  User,
  ZoomIn,
  ZoomOut,
  Layers,
  FileBadge,
  Scissors
} from 'lucide-react';

interface AiPassportPhotoWorkbenchProps {
  onSuccess?: () => void;
}

export default function AiPassportPhotoWorkbench({ onSuccess }: AiPassportPhotoWorkbenchProps) {
  const { lang } = useLanguage();

  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [bgColor, setBgColor] = useState<'white' | 'blue' | 'gray' | 'red' | 'original'>('white');
  const [enableDop, setEnableDop] = useState<boolean>(true);
  const [candidateName, setCandidateName] = useState<string>('CANDIDATE NAME');
  const [dopDate, setDopDate] = useState<string>(() => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `DOP: ${day}/${month}/${year}`;
  });

  const [sheetLayout, setSheetLayout] = useState<'4x6-8' | '4x6-6' | 'a4-16' | 'a4-32' | 'single'>('4x6-8');
  const [zoom, setZoom] = useState<number>(1.05);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [brightness, setBrightness] = useState<number>(5);
  const [contrast, setContrast] = useState<number>(5);
  const [suitBorder, setSuitBorder] = useState<boolean>(true);

  const [singlePhotoUrl, setSinglePhotoUrl] = useState<string | null>(null);
  const [sheetResultUrl, setSheetResultUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const hiddenCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const triggerCelebration = () => {
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.65 } });
    } catch {}
    if (onSuccess) onSuccess();
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhoto({
        file,
        url: URL.createObjectURL(file),
      });
      setSinglePhotoUrl(null);
      setSheetResultUrl(null);
    }
  };

  // Generate Passport Canvas
  const generatePassportCanvas = async (): Promise<HTMLCanvasElement | null> => {
    if (!photo) return null;
    const img = new Image();
    img.src = photo.url;
    await new Promise((res) => { img.onload = res; });

    // Official 3.5cm x 4.5cm passport dimension at 300 DPI = 413 x 531 pixels
    const width = 413;
    const height = 531;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // 1. Fill Background
    let bgHex = '#ffffff';
    if (bgColor === 'blue') bgHex = '#0072CE';
    else if (bgColor === 'gray') bgHex = '#E2E8F0';
    else if (bgColor === 'red') bgHex = '#C53030';

    if (bgColor !== 'original') {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Draw Image with zoom, pan, brightness & contrast filters
    ctx.save();
    ctx.filter = `brightness(${100 + brightness}%) contrast(${100 + contrast}%)`;

    // Center crop & scale
    const baseScale = Math.max(width / img.width, height / img.height) * zoom;
    const drawW = img.width * baseScale;
    const drawH = img.height * baseScale;
    const drawX = (width - drawW) / 2 + panX;
    const drawY = (height - drawH) / 2 + panY - 20; // slightly raise face

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();

    // 3. Optional Border Outline
    if (suitBorder) {
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, width - 2, height - 2);
    }

    // 4. DOP & Candidate Name Banner
    if (enableDop) {
      const bannerHeight = 84;
      const bannerY = height - bannerHeight;

      // Solid White Banner Box
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, bannerY, width, bannerHeight);

      // Top line for separation
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, bannerY);
      ctx.lineTo(width, bannerY);
      ctx.stroke();

      // Text Styles
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Name
      ctx.font = 'bold 22px Arial, sans-serif';
      ctx.fillText(candidateName.toUpperCase(), width / 2, bannerY + 26);

      // DOP Date
      ctx.font = 'bold 20px Arial, sans-serif';
      ctx.fillText(dopDate.toUpperCase(), width / 2, bannerY + 58);
    }

    return canvas;
  };

  // Generate full sheet layout
  const handleProcessPhotos = async () => {
    if (!photo) return;
    setIsGenerating(true);

    try {
      const singleCanvas = await generatePassportCanvas();
      if (!singleCanvas) return;

      const singleDataUrl = singleCanvas.toDataURL('image/jpeg', 0.98);
      setSinglePhotoUrl(singleDataUrl);

      if (sheetLayout === 'single') {
        setSheetResultUrl(singleDataUrl);
        setIsGenerating(false);
        triggerCelebration();
        return;
      }

      // Sheet generation at 300 DPI
      let sheetW = 1800; // 4x6 inch = 1200 x 1800 or 1800 x 1200
      let sheetH = 1200;
      let cols = 4;
      let rows = 2;

      if (sheetLayout === '4x6-8') {
        sheetW = 1800;
        sheetH = 1200;
        cols = 4;
        rows = 2;
      } else if (sheetLayout === '4x6-6') {
        sheetW = 1800;
        sheetH = 1200;
        cols = 3;
        rows = 2;
      } else if (sheetLayout === 'a4-16') {
        sheetW = 2480; // A4 @ 300 DPI (210 x 297mm)
        sheetH = 3508;
        cols = 4;
        rows = 4;
      } else if (sheetLayout === 'a4-32') {
        sheetW = 2480;
        sheetH = 3508;
        cols = 4;
        rows = 8;
      }

      const sheetCanvas = document.createElement('canvas');
      sheetCanvas.width = sheetW;
      sheetCanvas.height = sheetH;
      const sCtx = sheetCanvas.getContext('2d');
      if (!sCtx) return;

      // White sheet background
      sCtx.fillStyle = '#ffffff';
      sCtx.fillRect(0, 0, sheetW, sheetH);

      // Card dimensions on sheet
      const photoW = 390;
      const photoH = 500;

      const totalGridW = cols * photoW;
      const totalGridH = rows * photoH;
      const startX = (sheetW - totalGridW) / (cols + 1);
      const startY = (sheetH - totalGridH) / (rows + 1);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const posX = startX + c * (photoW + startX);
          const posY = startY + r * (photoH + startY);

          // Draw single photo
          sCtx.drawImage(singleCanvas, posX, posY, photoW, photoH);

          // Light cutting guide border & crosshairs
          sCtx.strokeStyle = '#CBD5E1';
          sCtx.lineWidth = 1;
          sCtx.setLineDash([4, 4]);
          sCtx.strokeRect(posX - 4, posY - 4, photoW + 8, photoH + 8);
          sCtx.setLineDash([]);
        }
      }

      // Watermark header for cyber cafe lab verification
      sCtx.fillStyle = '#94A3B8';
      sCtx.font = '14px Arial, sans-serif';
      sCtx.textAlign = 'right';
      sCtx.fillText('Dream Pixel Technology — Studio Passport Sheet 300 DPI', sheetW - 30, sheetH - 20);

      const sheetDataUrl = sheetCanvas.toDataURL('image/jpeg', 0.95);
      setSheetResultUrl(sheetDataUrl);
      triggerCelebration();
    } catch (err) {
      console.error(err);
      alert('Error generating passport sheet.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Download JPG
  const handleDownloadJpg = () => {
    if (!sheetResultUrl) return;
    const a = document.createElement('a');
    a.href = sheetResultUrl;
    a.download = `AI_Passport_Photos_${sheetLayout}_${Date.now()}.jpg`;
    a.click();
    triggerCelebration();
  };

  // Download Single Photo JPG
  const handleDownloadSingleJpg = () => {
    if (!singlePhotoUrl) return;
    const a = document.createElement('a');
    a.href = singlePhotoUrl;
    a.download = `Passport_Single_Photo_3.5x4.5cm_${Date.now()}.jpg`;
    a.click();
    triggerCelebration();
  };

  // Download Print PDF
  const handleDownloadPdf = () => {
    if (!sheetResultUrl) return;
    const isA4 = sheetLayout.startsWith('a4');
    const doc = new jsPDF({
      orientation: isA4 ? 'portrait' : 'landscape',
      unit: 'mm',
      format: isA4 ? 'a4' : [101.6, 152.4], // 4x6 inches in mm
    });

    const pageW = isA4 ? 210 : 152.4;
    const pageH = isA4 ? 297 : 101.6;

    doc.addImage(sheetResultUrl, 'JPEG', 0, 0, pageW, pageH);
    doc.save(`Printable_Passport_Sheet_${sheetLayout}_${Date.now()}.pdf`);
    triggerCelebration();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <canvas ref={hiddenCanvasRef} className="hidden" />

      {/* 1. Upload Card */}
      {!photo && (
        <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-12 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
          <input
            type="file"
            id="ai-passport-upload"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
          <label
            htmlFor="ai-passport-upload"
            className="cursor-pointer flex flex-col items-center justify-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
              <Camera className="w-8 h-8" />
            </div>
            <div>
              <span className="text-base font-bold text-slate-900 block">
                {lang === 'hi' ? 'अपनी फोटो या सेल्फी अपलोड करें' : 'Upload Your Portrait or Selfie'}
              </span>
              <span className="text-xs text-slate-500 mt-1 block max-w-md mx-auto">
                {lang === 'hi'
                  ? 'सामने देखते हुए खींची गई कोई भी फोटो चुनें। हम बैकग्राउंड सफेद/नीला कर देंगे और 8/16 फोटो की शीट बना देंगे।'
                  : 'Select any clear front-facing camera portrait. We will replace background, align DOP strip, and format printable 4x6 / A4 sheets.'}
              </span>
            </div>
            <span className="px-6 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer inline-flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span>{lang === 'hi' ? 'फोटो चुनें' : 'Select Photo'}</span>
            </span>
          </label>
        </div>
      )}

      {/* 2. Controls & Live Studio Studio Editor */}
      {photo && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Live Preview & Alignment */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-900 rounded-2xl p-6 text-white space-y-4">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  {lang === 'hi' ? 'लाइव पासपोर्ट प्रीव्यू (3.5 x 4.5 cm)' : 'Live Passport Preview (3.5 x 4.5 cm)'}
                </span>
              </div>

              {/* Photo Box Simulation */}
              <div
                className="relative overflow-hidden shadow-2xl border-2 border-slate-700 rounded-md"
                style={{
                  width: '206px',
                  height: '265px',
                  backgroundColor:
                    bgColor === 'blue'
                      ? '#0072CE'
                      : bgColor === 'gray'
                      ? '#E2E8F0'
                      : bgColor === 'red'
                      ? '#C53030'
                      : '#ffffff',
                }}
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all"
                  style={{
                    backgroundImage: `url(${photo.url})`,
                    transform: `scale(${zoom}) translate(${panX}px, ${panY - 10}px)`,
                    filter: `brightness(${100 + brightness}%) contrast(${100 + contrast}%)`,
                  }}
                />

                {/* DOP Strip Preview */}
                {enableDop && (
                  <div className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-black text-black text-center py-1 px-1 flex flex-col justify-center items-center">
                    <span className="text-[11px] font-black uppercase tracking-tight leading-none">
                      {candidateName || 'NAME'}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-tight leading-tight mt-0.5">
                      {dopDate || 'DOP: 25/02/2026'}
                    </span>
                  </div>
                )}
              </div>

              {/* Pan & Zoom Controls */}
              <div className="w-full space-y-2 pt-2 border-t border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>{lang === 'hi' ? 'फेस जूम:' : 'Face Zoom:'}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.05).toFixed(2)))}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-orange-400 font-bold">{zoom.toFixed(2)}x</span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.05).toFixed(2)))}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span>{lang === 'hi' ? 'ऊपर / नीचे शिफ्ट:' : 'Up / Down Pan:'}</span>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    value={panY}
                    onChange={(e) => setPanY(Number(e.target.value))}
                    className="w-28 accent-orange-500"
                  />
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span>{lang === 'hi' ? 'ब्राइटनेस / चमक:' : 'Brightness:'}</span>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-28 accent-orange-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPhoto(null);
                    setSinglePhotoUrl(null);
                    setSheetResultUrl(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-900/40 text-red-300 hover:bg-red-900/70 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'फोटो बदलें' : 'Change Photo'}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Customization Settings */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-orange-600" />
                <span>{lang === 'hi' ? 'स्टूडियो व फॉर्म सेटिंग्स' : 'Studio & Sheet Settings'}</span>
              </h3>

              {/* 1. Background Color Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  {lang === 'hi' ? '1. बैकग्राउंड रंग (Background Color):' : '1. Background Color:'}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'white', labelEn: 'Pure White', labelHi: 'सफेद (SSC/Police)', colorBg: 'bg-white border-slate-300 text-slate-800' },
                    { id: 'blue', labelEn: 'Studio Blue', labelHi: 'नीला (Blue)', colorBg: 'bg-blue-600 text-white' },
                    { id: 'gray', labelEn: 'Neutral Gray', labelHi: 'हल्का ग्रे (Gray)', colorBg: 'bg-slate-200 text-slate-800' },
                    { id: 'red', labelEn: 'Red / Crimson', labelHi: 'लाल (Red)', colorBg: 'bg-red-600 text-white' },
                  ].map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setBgColor(bg.id as any)}
                      className={`p-2 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer text-center ${
                        bgColor === bg.id
                          ? 'border-orange-600 ring-2 ring-orange-500/20'
                          : 'border-transparent'
                      } ${bg.colorBg}`}
                    >
                      {lang === 'hi' ? bg.labelHi : bg.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. DOP & Name Overlay */}
              <div className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enableDop}
                      onChange={(e) => setEnableDop(e.target.checked)}
                      className="w-4 h-4 accent-orange-600 rounded"
                    />
                    <span>{lang === 'hi' ? 'नाम व तारीख (DOP) बैनर जोड़ें' : 'Add Name & Date of Photo (DOP) Strip'}</span>
                  </label>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-orange-200 text-orange-800">
                    SSC / UPSC Rule
                  </span>
                </div>

                {enableDop && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        {lang === 'hi' ? 'उम्मीदवार का नाम:' : 'Candidate Name:'}
                      </label>
                      <input
                        type="text"
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        placeholder="e.g. RAHUL KUMAR"
                        className="w-full p-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900 uppercase"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        {lang === 'hi' ? 'फोटो की तारीख (DOP):' : 'Date of Photo (DOP):'}
                      </label>
                      <input
                        type="text"
                        value={dopDate}
                        onChange={(e) => setDopDate(e.target.value)}
                        placeholder="DOP: 25/02/2026"
                        className="w-full p-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900 uppercase"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Paper / Sheet Layout */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  {lang === 'hi' ? '3. प्रिंटेबल शीट लेआउट चुनें:' : '3. Choose Printable Sheet Layout:'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: '4x6-8', nameEn: '4x6 Photo (8 Photos)', nameHi: '4x6 शीट (8 फोटो)' },
                    { id: '4x6-6', nameEn: '4x6 Photo (6 Photos)', nameHi: '4x6 शीट (6 फोटो)' },
                    { id: 'a4-16', nameEn: 'A4 Page (16 Photos)', nameHi: 'A4 शीट (16 फोटो)' },
                    { id: 'a4-32', nameEn: 'A4 Page (32 Photos)', nameHi: 'A4 शीट (32 फोटो)' },
                    { id: 'single', nameEn: 'Single HD Photo', nameHi: 'सिंगल 1 फोटो' },
                  ].map((layout) => (
                    <button
                      key={layout.id}
                      type="button"
                      onClick={() => setSheetLayout(layout.id as any)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        sheetLayout === layout.id
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {lang === 'hi' ? layout.nameHi : layout.nameEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleProcessPhotos}
                disabled={isGenerating}
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'hi' ? 'शीट तैयार हो रही है...' : 'Generating 300 DPI Sheet...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'पासपोर्ट शीट बनाएं व डाउनलोड करें' : 'Generate Studio Passport Sheet'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3. Output Result Section */}
          {sheetResultUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>{lang === 'hi' ? 'पासपोर्ट शीट तैयार है (300 DPI Ultra HD)' : 'Passport Sheet Ready (300 DPI Ultra HD)'}</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {lang === 'hi'
                      ? 'काटने के लिए कटिंग लाइनें और मानक 3.5 x 4.5 cm नाप शामिल हैं।'
                      : 'Equipped with scissor cutting lines and exact 3.5 x 4.5 cm physical specifications.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJpg}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'शीट इमेज (JPG) डाउनलोड' : 'Download Sheet (JPG)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'प्रिंटेबल पीडीएफ (PDF)' : 'Print Sheet (PDF)'}</span>
                  </button>

                  {singlePhotoUrl && (
                    <button
                      type="button"
                      onClick={handleDownloadSingleJpg}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      <span>{lang === 'hi' ? 'सिंगल फोटो (Single JPG)' : 'Single Photo JPG'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Sheet Visual Preview */}
              <div className="bg-slate-950 p-4 rounded-xl flex items-center justify-center overflow-auto max-h-96">
                <img
                  src={sheetResultUrl}
                  alt="Generated Passport Sheet"
                  className="max-h-80 object-contain rounded-sm shadow-xl border border-slate-800"
                />
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
