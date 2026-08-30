'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import { jsPDF } from 'jspdf';
import * as pdfjsLib from 'pdfjs-dist';
import {
  UploadCloud,
  FileText,
  Settings2,
  Download,
  AlertCircle,
  RefreshCw,
  CheckCircle2,
  Trash2,
  Maximize
} from 'lucide-react';

// Configure PDF.js worker
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

interface PdfCompressorWorkbenchProps {
  onSuccess?: () => void;
}

export default function PdfCompressorWorkbench({ onSuccess }: PdfCompressorWorkbenchProps) {
  const { lang } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<{ file: File; url: string; size: number } | null>(null);
  const [compressLevel, setCompressLevel] = useState<number>(0.6); // Quality 0.1 to 1.0
  const [dpi, setDpi] = useState<number>(150); // Scale factor basically
  const [compressedPdfUrl, setCompressedPdfUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf') {
        setErrorMsg(lang === 'hi' ? 'कृपया केवल PDF फाइल चुनें।' : 'Please select a valid PDF file.');
        return;
      }
      setSelectedFile({
        file,
        url: URL.createObjectURL(file),
        size: file.size,
      });
      setCompressedPdfUrl(null);
      setCompressedSize(null);
      setErrorMsg(null);
      setProgress(0);
    }
  };

  const removeFile = () => {
    if (selectedFile) URL.revokeObjectURL(selectedFile.url);
    if (compressedPdfUrl) URL.revokeObjectURL(compressedPdfUrl);
    setSelectedFile(null);
    setCompressedPdfUrl(null);
    setCompressedSize(null);
    setProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const compressPdf = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setErrorMsg(null);
    setProgress(10);

    try {
      const arrayBuffer = await selectedFile.file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
      const pdf = await loadingTask.promise;
      const numPages = pdf.numPages;
      setProgress(20);

      const newPdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4',
      });

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: dpi / 72 }); // 72 is default PDF DPI

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas context not available');

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        // @ts-ignore - 'canvas' property type mismatch in pdfjs-dist types
        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        const imgData = canvas.toDataURL('image/jpeg', compressLevel);
        
        const pdfWidth = newPdf.internal.pageSize.getWidth();
        const pdfHeight = newPdf.internal.pageSize.getHeight();
        
        // Scale image to fit exactly within a4
        if (i > 1) {
          newPdf.addPage();
        }
        
        newPdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
        
        setProgress(20 + Math.floor((i / numPages) * 70));
      }

      const blob = newPdf.output('blob');
      const compressedUrl = URL.createObjectURL(blob);
      
      setCompressedPdfUrl(compressedUrl);
      setCompressedSize(blob.size);
      setProgress(100);
      
      if (onSuccess) onSuccess();

    } catch (err: any) {
      console.error(err);
      setErrorMsg(lang === 'hi' 
        ? 'पीडीएफ प्रोसेस करने में त्रुटि आई: ' + (err.message || 'Unknown error')
        : 'Error processing PDF: ' + (err.message || 'Unknown error'));
    } finally {
      setIsProcessing(false);
    }
  };

  // Prevent memory leaks
  useEffect(() => {
    return () => {
      if (selectedFile) URL.revokeObjectURL(selectedFile.url);
      if (compressedPdfUrl) URL.revokeObjectURL(compressedPdfUrl);
    };
  }, [selectedFile, compressedPdfUrl]);

  return (
    <div className="space-y-6">
      
      {/* Upload Zone */}
      {!selectedFile && (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="w-full border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-10 sm:p-14 text-center cursor-pointer bg-slate-50 hover:bg-orange-50/50 transition-all flex flex-col items-center justify-center min-h-[300px]"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf"
            className="hidden"
          />
          <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center mb-6 text-slate-400">
            <UploadCloud className="w-10 h-10" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
            {lang === 'hi' ? 'पीडीएफ फाइल यहाँ अपलोड करें' : 'Upload PDF Document'}
          </h3>
          <p className="text-sm text-slate-500 font-medium max-w-sm mx-auto">
            {lang === 'hi' 
              ? 'टैप करें या अपनी फाइल यहाँ चुनें (अधिकतम 50MB)।' 
              : 'Click to select or drag and drop your PDF here (Max 50MB).'}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600">.pdf</span>
          </div>
        </div>
      )}

      {/* Editor & Preview Workspace */}
      {selectedFile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Controls */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-6">
            
            {/* Selected File Info */}
            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate pr-2">
                    {selectedFile.file.name}
                  </p>
                  <p className="text-xs font-semibold text-slate-500">
                    Original Size: <span className="text-slate-700">{formatBytes(selectedFile.size)}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Quality & Resolution Settings */}
            <div className="space-y-5 pt-2">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-orange-600" />
                <h4 className="text-sm font-bold text-slate-900">
                  {lang === 'hi' ? 'कंप्रेशन सेटिंग्स (साइज एडजस्ट करें)' : 'Compression Settings'}
                </h4>
              </div>

              {/* Resolution Slider */}
              <div className="space-y-3 p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600">{lang === 'hi' ? 'रेज़ोल्यूशन (DPI)' : 'Resolution (DPI)'}</span>
                  <span className="text-orange-600">{dpi} DPI</span>
                </div>
                <input
                  type="range"
                  min="72"
                  max="300"
                  step="1"
                  value={dpi}
                  onChange={(e) => {
                    setDpi(Number(e.target.value));
                    setCompressedPdfUrl(null); // invalidate previous result
                  }}
                  className="w-full accent-orange-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                  <span>Small Size (72)</span>
                  <span>High Quality (300)</span>
                </div>
              </div>

              {/* JPEG Quality Slider */}
              <div className="space-y-3 p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600">{lang === 'hi' ? 'इमेज क्वालिटी' : 'Image Quality'}</span>
                  <span className="text-orange-600">{Math.round(compressLevel * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={compressLevel}
                  onChange={(e) => {
                    setCompressLevel(Number(e.target.value));
                    setCompressedPdfUrl(null);
                  }}
                  className="w-full accent-orange-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                  <span>Lowest Size (10%)</span>
                  <span>Best Quality (100%)</span>
                </div>
              </div>

              {/* Advice Box */}
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-800 font-medium leading-relaxed">
                {lang === 'hi'
                  ? 'टिप: यदि फाइल का साइज बहुत कम करना है, तो रेज़ोल्यूशन 100-150 और क्वालिटी 50% के आसपास रखें।'
                  : 'Tip: For max compression (e.g. under 100KB), try 100 DPI and 40% Image Quality. For clarity, use 150 DPI and 60% Quality.'}
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-bold rounded-xl flex items-start gap-2 border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={compressPdf}
              disabled={isProcessing}
              className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-70 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{lang === 'hi' ? `प्रोसेस हो रहा है... ${progress}%` : `Processing... ${progress}%`}</span>
                </>
              ) : (
                <>
                  <Maximize className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'कंप्रेस / साइज बदलें' : 'Compress PDF File'}</span>
                </>
              )}
            </button>
          </div>

          {/* Right Preview & Download */}
          <div className="lg:col-span-7 space-y-4">
            {!compressedPdfUrl ? (
              <div className="bg-slate-50 border border-slate-200 rounded-3xl h-[400px] lg:h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-sm font-medium">
                  {lang === 'hi' 
                    ? 'कंप्रेस बटन दबाने के बाद यहाँ रिजल्ट दिखाई देगा।' 
                    : 'Adjust settings and click compress to see the result here.'}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-6">
                
                {/* Result Status Card */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                  <h4 className="text-emerald-900 font-bold text-lg mb-1">
                    {lang === 'hi' ? 'फाइल सफलतापूर्वक तैयार!' : 'Compression Successful!'}
                  </h4>
                  
                  <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-emerald-200/60">
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-700 uppercase tracking-wider font-bold mb-1">Original</p>
                      <p className="text-sm font-semibold text-slate-600 line-through">
                        {formatBytes(selectedFile.size)}
                      </p>
                    </div>
                    <div className="w-px h-8 bg-emerald-200"></div>
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-700 uppercase tracking-wider font-bold mb-1">New Size</p>
                      <p className="text-xl font-black text-emerald-700">
                        {compressedSize ? formatBytes(compressedSize) : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* PDF Object Preview */}
                <div className="w-full h-[400px] border border-slate-200 rounded-2xl overflow-hidden bg-slate-100">
                  <object
                    data={compressedPdfUrl}
                    type="application/pdf"
                    className="w-full h-full"
                  >
                    <p className="p-4 text-sm text-slate-500 text-center">
                      Preview not available. Please download to view.
                    </p>
                  </object>
                </div>

                {/* Download Button */}
                <a
                  href={compressedPdfUrl}
                  download={`Compressed_${selectedFile.file.name}`}
                  className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>
                    {lang === 'hi' ? 'कंप्रेस्ड पीडीएफ डाउनलोड करें' : 'Download Optimized PDF'}
                  </span>
                </a>
                
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
