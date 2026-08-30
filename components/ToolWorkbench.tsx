'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { PDFDocument } from 'pdf-lib';
import jsPDF from 'jspdf';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Image as ImageIcon,
  Minimize2,
  Combine,
  FileBadge,
  Scissors,
  QrCode,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Sparkles,
  Zap,
  Layers,
  Printer,
  Sliders,
  Camera,
  FileStack,
  Check,
  AlertCircle,
  CreditCard,
  BookOpen
} from 'lucide-react';
import AiPassportPhotoWorkbench from './AiPassportPhotoWorkbench';
import ProFileConverterWorkbench from './ProFileConverterWorkbench';
import ProIdCardPrinterWorkbench from './ProIdCardPrinterWorkbench';
import GuideAndBlogWorkbench from './GuideAndBlogWorkbench';

import PdfCompressorWorkbench from './PdfCompressorWorkbench';

interface ToolWorkbenchProps {
  toolId: string;
  onSuccess?: () => void;
}

export default function ToolWorkbench({ toolId, onSuccess }: ToolWorkbenchProps) {
  const { lang } = useLanguage();

  // Tool 1: Merge PDF State
  const [mergePdfFiles, setMergePdfFiles] = useState<File[]>([]);
  const [isMergingPdf, setIsMergingPdf] = useState(false);

  // Tool 2: Image to PDF State
  const [imgToPdfFiles, setImgToPdfFiles] = useState<{ file: File; url: string }[]>([]);
  const [pdfOrientation, setPdfOrientation] = useState<'p' | 'l'>('p');
  const [pdfMargin, setPdfMargin] = useState<number>(10);
  const [isConvertingImgToPdf, setIsConvertingImgToPdf] = useState(false);

  // Tool 3: Image Merger State
  const [joinImages, setJoinImages] = useState<{ file: File; url: string }[]>([]);
  const [joinDirection, setJoinDirection] = useState<'horizontal' | 'vertical' | 'grid'>('horizontal');
  const [joinBorderColor, setJoinBorderColor] = useState<string>('#ffffff');
  const [joinBorderWidth, setJoinBorderWidth] = useState<number>(10);
  const [joinedImgResult, setJoinedImgResult] = useState<string | null>(null);

  // Tool 4: Image Compressor State
  const [compressImage, setCompressImage] = useState<{ file: File; url: string; origSize: number } | null>(null);
  const [compressQuality, setCompressQuality] = useState<number>(0.7);
  const [compressedResult, setCompressedResult] = useState<{ url: string; size: number } | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  // Tool 5: Passport Photo Maker State
  const [passportPhoto, setPassportPhoto] = useState<{ file: File; url: string } | null>(null);
  const [passportCount, setPassportCount] = useState<number>(8);
  const [passportBgColor, setPassportBgColor] = useState<string>('white');
  const [passportPaperSize, setPassportPaperSize] = useState<'4x6' | 'a4'>('4x6');
  const [passportSheetResult, setPassportSheetResult] = useState<string | null>(null);

  // Tool 6: Govt Job Resizer State
  const [govtTargetType, setGovtTargetType] = useState<'photo' | 'signature'>('photo');
  const [govtExamPreset, setGovtExamPreset] = useState<'ssc' | 'upsc' | 'uksssc' | 'custom'>('ssc');
  const [govtImage, setGovtImage] = useState<{ file: File; url: string; origSize: number } | null>(null);
  const [govtResult, setGovtResult] = useState<{ url: string; size: number; width: number; height: number } | null>(null);

  // Tool 7: Doc Scanner FX State
  const [docScanImage, setDocScanImage] = useState<{ file: File; url: string } | null>(null);
  const [docScanFilter, setDocScanFilter] = useState<'bw' | 'grayscale' | 'enhanced'>('bw');
  const [docScanThreshold, setDocScanThreshold] = useState<number>(128);
  const [docScanResult, setDocScanResult] = useState<string | null>(null);

  // Tool 8: PDF Page Split State
  const [splitPdfFile, setSplitPdfFile] = useState<File | null>(null);
  const [splitPageInput, setSplitPageInput] = useState<string>('1');
  const [splitTotalPages, setSplitTotalPages] = useState<number>(0);
  const [isSplittingPdf, setIsSplittingPdf] = useState(false);

  // Tool 9: Format Converter State
  const [convFile, setConvFile] = useState<{ file: File; url: string } | null>(null);
  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null);

  // Tool 10: QR Code Generator State
  const [qrType, setQrType] = useState<'upi' | 'url' | 'text' | 'whatsapp'>('upi');
  const [qrUpiId, setQrUpiId] = useState<string>('7830842056@okbizaxis');
  const [qrAmount, setQrAmount] = useState<string>('');
  const [qrPayeeName, setQrPayeeName] = useState<string>('Dream Pixel Technology');
  const [qrUrlInput, setQrUrlInput] = useState<string>('https://dreampixeltechnology.in');
  const [qrTextInput, setQrTextInput] = useState<string>('Dream Pixel Technology - Khatima');
  const [qrWaPhone, setQrWaPhone] = useState<string>('9412901832');
  const [qrWaMsg, setQrWaMsg] = useState<string>('Hello Dream Pixel Technology');

  // Trigger celebration on tool completion
  const triggerSuccessCelebration = () => {
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 }
      });
    } catch {
      // safe ignore
    }
    if (onSuccess) onSuccess();
  };

  /* ================= TOOL 1: MERGE PDF ================= */
  const handleMergePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
      setMergePdfFiles(prev => [...prev, ...files]);
    }
  };

  const handleMergePdfDownload = async () => {
    if (mergePdfFiles.length < 2) return;
    setIsMergingPdf(true);
    try {
      const mergedPdf = await PDFDocument.create();
      for (const file of mergePdfFiles) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }
      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as any], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Merged_Document_${Date.now()}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      triggerSuccessCelebration();
    } catch {
      alert('Error merging PDFs. Please check if the PDFs are password-protected.');
    } finally {
      setIsMergingPdf(false);
    }
  };

  /* ================= TOOL 2: IMAGES TO PDF ================= */
  const handleImgToPdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(f => ({
        file: f,
        url: URL.createObjectURL(f),
      }));
      setImgToPdfFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleImgToPdfDownload = async () => {
    if (imgToPdfFiles.length === 0) return;
    setIsConvertingImgToPdf(true);
    try {
      const doc = new jsPDF({
        orientation: pdfOrientation,
        unit: 'mm',
        format: 'a4',
      });

      for (let i = 0; i < imgToPdfFiles.length; i++) {
        if (i > 0) doc.addPage('a4', pdfOrientation);
        const imgItem = imgToPdfFiles[i];

        const img = new Image();
        img.src = imgItem.url;
        await new Promise((resolve) => {
          img.onload = resolve;
        });

        const pageWidth = pdfOrientation === 'p' ? 210 : 297;
        const pageHeight = pdfOrientation === 'p' ? 297 : 210;

        const maxW = pageWidth - pdfMargin * 2;
        const maxH = pageHeight - pdfMargin * 2;

        const imgRatio = img.width / img.height;
        let finalW = maxW;
        let finalH = maxW / imgRatio;

        if (finalH > maxH) {
          finalH = maxH;
          finalW = maxH * imgRatio;
        }

        const xPos = (pageWidth - finalW) / 2;
        const yPos = (pageHeight - finalH) / 2;

        doc.addImage(imgItem.url, 'JPEG', xPos, yPos, finalW, finalH, undefined, 'FAST');
      }

      doc.save(`Images_to_PDF_${Date.now()}.pdf`);
      triggerSuccessCelebration();
    } catch {
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsConvertingImgToPdf(false);
    }
  };

  /* ================= TOOL 3: IMAGE MERGER ================= */
  const handleJoinImgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(f => ({
        file: f,
        url: URL.createObjectURL(f),
      }));
      setJoinImages(prev => [...prev, ...newFiles]);
      setJoinedImgResult(null);
    }
  };

  const handleGenerateJoinedImage = async () => {
    if (joinImages.length < 2) return;

    const loadedImages: HTMLImageElement[] = await Promise.all(
      joinImages.map((item) => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.src = item.url;
          img.onload = () => resolve(img);
        });
      })
    );

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pad = joinBorderWidth;

    if (joinDirection === 'horizontal') {
      const maxHeight = Math.max(...loadedImages.map(img => img.height));
      const scaledWidths = loadedImages.map(img => (img.width * maxHeight) / img.height);
      const totalWidth = scaledWidths.reduce((acc, w) => acc + w, 0) + pad * (loadedImages.length + 1);
      const canvasHeight = maxHeight + pad * 2;

      canvas.width = totalWidth;
      canvas.height = canvasHeight;

      ctx.fillStyle = joinBorderColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let currentX = pad;
      loadedImages.forEach((img, idx) => {
        const w = scaledWidths[idx];
        ctx.drawImage(img, currentX, pad, w, maxHeight);
        currentX += w + pad;
      });
    } else if (joinDirection === 'vertical') {
      const maxWidth = Math.max(...loadedImages.map(img => img.width));
      const scaledHeights = loadedImages.map(img => (img.height * maxWidth) / img.width);
      const totalHeight = scaledHeights.reduce((acc, h) => acc + h, 0) + pad * (loadedImages.length + 1);
      const canvasWidth = maxWidth + pad * 2;

      canvas.width = canvasWidth;
      canvas.height = totalHeight;

      ctx.fillStyle = joinBorderColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let currentY = pad;
      loadedImages.forEach((img, idx) => {
        const h = scaledHeights[idx];
        ctx.drawImage(img, pad, currentY, maxWidth, h);
        currentY += h + pad;
      });
    } else {
      const cols = 2;
      const rows = Math.ceil(loadedImages.length / cols);
      const cellW = Math.max(...loadedImages.map(img => img.width));
      const cellH = Math.max(...loadedImages.map(img => img.height));

      canvas.width = cellW * cols + pad * (cols + 1);
      canvas.height = cellH * rows + pad * (rows + 1);

      ctx.fillStyle = joinBorderColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      loadedImages.forEach((img, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = pad + col * (cellW + pad);
        const y = pad + row * (cellH + pad);
        ctx.drawImage(img, x, y, cellW, cellH);
      });
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    setJoinedImgResult(dataUrl);
    triggerSuccessCelebration();
  };

  /* ================= TOOL 4: IMAGE COMPRESSOR ================= */
  const handleCompressUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCompressImage({
        file,
        url: URL.createObjectURL(file),
        origSize: file.size,
      });
      setCompressedResult(null);
    }
  };

  const handleRunCompression = async () => {
    if (!compressImage) return;
    setIsCompressing(true);

    const img = new Image();
    img.src = compressImage.url;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement('canvas');
    let width = img.width;
    let height = img.height;

    const maxDim = 1920;
    if (width > maxDim || height > maxDim) {
      if (width > height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, width, height);

    const compressedDataUrl = canvas.toDataURL('image/jpeg', compressQuality);
    const base64Length = compressedDataUrl.length - 'data:image/jpeg;base64,'.length;
    const sizeInBytes = Math.round((base64Length * 3) / 4);

    setCompressedResult({
      url: compressedDataUrl,
      size: sizeInBytes,
    });
    setIsCompressing(false);
    triggerSuccessCelebration();
  };

  /* ================= TOOL 5: PASSPORT PHOTO MAKER ================= */
  const handlePassportUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPassportPhoto({
        file,
        url: URL.createObjectURL(file),
      });
      setPassportSheetResult(null);
    }
  };

  const handleGeneratePassportSheet = async () => {
    if (!passportPhoto) return;

    const img = new Image();
    img.src = passportPhoto.url;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const is4x6 = passportPaperSize === '4x6';
    const canvasW = is4x6 ? 1800 : 2480;
    const canvasH = is4x6 ? 1200 : 3508;

    canvas.width = canvasW;
    canvas.height = canvasH;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasW, canvasH);

    const photoW = 413;
    const photoH = 531;
    const margin = 40;
    const border = 6;

    const cols = is4x6 ? 4 : 5;
    const rows = Math.ceil(passportCount / cols);

    const totalGridW = cols * photoW + (cols - 1) * margin;
    const totalGridH = rows * photoH + (rows - 1) * margin;

    const startX = (canvasW - totalGridW) / 2;
    const startY = (canvasH - totalGridH) / 2;

    for (let i = 0; i < passportCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * (photoW + margin);
      const y = startY + row * (photoH + margin);

      ctx.fillStyle = passportBgColor === 'blue' ? '#3b82f6' : passportBgColor === 'light-gray' ? '#f3f4f6' : '#ffffff';
      ctx.fillRect(x, y, photoW, photoH);

      const imgRatio = img.width / img.height;
      const targetRatio = photoW / photoH;
      let sX = 0, sY = 0, sW = img.width, sH = img.height;

      if (imgRatio > targetRatio) {
        sW = img.height * targetRatio;
        sX = (img.width - sW) / 2;
      } else {
        sH = img.width / targetRatio;
        sY = (img.height - sH) / 2;
      }

      ctx.drawImage(img, sX, sY, sW, sH, x, y, photoW, photoH);

      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = border;
      ctx.strokeRect(x, y, photoW, photoH);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.98);
    setPassportSheetResult(dataUrl);
    triggerSuccessCelebration();
  };

  /* ================= TOOL 6: GOVT JOB RESIZER ================= */
  const handleGovtUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setGovtImage({
        file,
        url: URL.createObjectURL(file),
        origSize: file.size,
      });
      setGovtResult(null);
    }
  };

  const handleGovtResizeRun = async () => {
    if (!govtImage) return;

    let targetW = 350;
    let targetH = 450;
    let targetKBMax = 50;

    if (govtTargetType === 'signature') {
      targetW = 400;
      targetH = 150;
      targetKBMax = 20;
    }

    const img = new Image();
    img.src = govtImage.url;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    let q = 0.85;
    let dataUrl = canvas.toDataURL('image/jpeg', q);
    let sizeBytes = Math.round(((dataUrl.length - 23) * 3) / 4);

    while (sizeBytes > targetKBMax * 1024 && q > 0.1) {
      q -= 0.08;
      dataUrl = canvas.toDataURL('image/jpeg', q);
      sizeBytes = Math.round(((dataUrl.length - 23) * 3) / 4);
    }

    setGovtResult({
      url: dataUrl,
      size: sizeBytes,
      width: targetW,
      height: targetH,
    });
    triggerSuccessCelebration();
  };

  /* ================= TOOL 7: DOC SCANNER ================= */
  const handleDocScanUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDocScanImage({
        file,
        url: URL.createObjectURL(file),
      });
      setDocScanResult(null);
    }
  };

  const handleRunDocScan = async () => {
    if (!docScanImage) return;

    const img = new Image();
    img.src = docScanImage.url;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(img, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;

      if (docScanFilter === 'bw') {
        const val = gray > docScanThreshold ? 255 : 0;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      } else if (docScanFilter === 'enhanced') {
        const contrast = 1.6;
        const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
        const val = Math.min(255, Math.max(0, factor * (gray - 128) + 128));
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      } else if (docScanFilter === 'grayscale') {
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    const resultUrl = canvas.toDataURL('image/jpeg', 0.95);
    setDocScanResult(resultUrl);
    triggerSuccessCelebration();
  };

  /* ================= TOOL 8: PDF SPLITTER ================= */
  const handleSplitPdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSplitPdfFile(file);
      try {
        const arrayBuf = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuf);
        setSplitTotalPages(pdf.getPageCount());
      } catch {
        setSplitTotalPages(1);
      }
    }
  };

  const handleRunSplitPdf = async () => {
    if (!splitPdfFile) return;
    setIsSplittingPdf(true);
    try {
      const arrayBuf = await splitPdfFile.arrayBuffer();
      const srcPdf = await PDFDocument.load(arrayBuf);
      const newPdf = await PDFDocument.create();

      const total = srcPdf.getPageCount();
      const pageNumbers = new Set<number>();

      const segments = splitPageInput.split(',').map(s => s.trim());
      for (const seg of segments) {
        if (seg.includes('-')) {
          const [startStr, endStr] = seg.split('-').map(x => parseInt(x, 10));
          if (!isNaN(startStr) && !isNaN(endStr)) {
            for (let p = Math.max(1, startStr); p <= Math.min(total, endStr); p++) {
              pageNumbers.add(p - 1);
            }
          }
        } else {
          const p = parseInt(seg, 10);
          if (!isNaN(p) && p >= 1 && p <= total) {
            pageNumbers.add(p - 1);
          }
        }
      }

      if (pageNumbers.size === 0) {
        alert('Please enter valid page numbers (e.g. 1, 2 or 1-3)');
        setIsSplittingPdf(false);
        return;
      }

      const indices = Array.from(pageNumbers).sort((a, b) => a - b);
      const copiedPages = await newPdf.copyPages(srcPdf, indices);
      copiedPages.forEach(p => newPdf.addPage(p));

      const newPdfBytes = await newPdf.save();
      const blob = new Blob([newPdfBytes as any], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Extracted_Pages_${splitPageInput}_${Date.now()}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      triggerSuccessCelebration();
    } catch {
      alert('Error splitting PDF.');
    } finally {
      setIsSplittingPdf(false);
    }
  };

  /* ================= TOOL 9: FORMAT CONVERTER ================= */
  const handleConvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setConvFile({
        file,
        url: URL.createObjectURL(file),
      });
      setConvertedUrl(null);
    }
  };

  const handleRunFormatConvert = async () => {
    if (!convFile) return;
    const img = new Image();
    img.src = convFile.url;
    await new Promise(resolve => { img.onload = resolve; });

    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (targetFormat === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);

    const converted = canvas.toDataURL(targetFormat, 0.95);
    setConvertedUrl(converted);
    triggerSuccessCelebration();
  };

  /* ================= TOOL 10: QR CODE GENERATOR ================= */
  const getQrValue = () => {
    if (qrType === 'upi') {
      return qrAmount && Number(qrAmount) > 0
        ? `upi://pay?pa=${qrUpiId}&pn=${encodeURIComponent(qrPayeeName)}&am=${qrAmount}&cu=INR`
        : `upi://pay?pa=${qrUpiId}&pn=${encodeURIComponent(qrPayeeName)}&cu=INR`;
    }
    if (qrType === 'url') return qrUrlInput;
    if (qrType === 'whatsapp') return `https://wa.me/91${qrWaPhone}?text=${encodeURIComponent(qrWaMsg)}`;
    return qrTextInput;
  };

  const handleDownloadQrPng = () => {
    const svg = document.getElementById('workbench-qr-svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.download = `QR_Code_${qrType}_${Date.now()}.png`;
        a.href = pngFile;
        a.click();
        triggerSuccessCelebration();
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="w-full">
      {/* 1. MERGE MULTIPLE PDFS */}
      {toolId === 'merge-pdf' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="merge-pdf-input"
              multiple
              accept="application/pdf"
              onChange={handleMergePdfUpload}
              className="hidden"
            />
            <label
              htmlFor="merge-pdf-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Upload className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'कंप्यूटर/फोन से पीडीएफ फाइलें चुनें' : 'Click to select PDF files from computer or mobile'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? '(2 या अधिक पीडीएफ फाइलें एक साथ जोड़ें)' : '(Select 2 or more PDF documents to merge into a single file)'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'पीडीएफ फाइलें चुनें' : 'Choose PDF Files'}
              </span>
            </label>
          </div>

          {mergePdfFiles.length > 0 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {lang === 'hi' ? `चयनित पीडीएफ (${mergePdfFiles.length} फाइलें):` : `Selected PDFs (${mergePdfFiles.length} files):`}
                </span>
                <button
                  type="button"
                  onClick={() => setMergePdfFiles([])}
                  className="text-xs text-red-600 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {lang === 'hi' ? 'सभी हटाएं' : 'Clear All'}
                </button>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                {mergePdfFiles.map((file, idx) => (
                  <div key={idx} className="p-3.5 flex items-center justify-between text-xs hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <span className="w-6 h-6 rounded-full bg-slate-200 font-bold text-slate-700 flex items-center justify-center shrink-0 text-[11px]">
                        {idx + 1}
                      </span>
                      <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                      <span className="font-semibold text-slate-900 truncate">
                        {file.name}
                      </span>
                    </div>
                    <span className="text-slate-500 font-mono text-[11px] shrink-0 ml-2">
                      {(file.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleMergePdfDownload}
                disabled={isMergingPdf || mergePdfFiles.length < 2}
                className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-black shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isMergingPdf ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'hi' ? 'पीडीएफ मर्ज की जा रही है...' : 'Merging PDFs in Browser...'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'मर्ज की गई पीडीएफ डाउनलोड करें' : 'Download Merged PDF'}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* 2. IMAGES TO PDF */}
      {toolId === 'img-to-pdf' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="img-to-pdf-input"
              multiple
              accept="image/png, image/jpeg, image/webp"
              onChange={handleImgToPdfUpload}
              className="hidden"
            />
            <label
              htmlFor="img-to-pdf-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <FileStack className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'फोटो या स्कैन किए गए पेज चुनें (JPG, PNG, WEBP)' : 'Select Photos or Scanned Pages (JPG, PNG, WEBP)'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'मार्कशीट, आधार, रसीद या नोट्स को साफ A4 पीडीएफ में बदलें' : 'Convert receipts, marksheet photos, notes, or certificates into printable PDF'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'फोटो सेलेक्ट करें' : 'Select Images'}
              </span>
            </label>
          </div>

          {imgToPdfFiles.length > 0 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-600 mb-1.5">{lang === 'hi' ? 'पेज का रुख (Orientation):' : 'Page Orientation:'}</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPdfOrientation('p')}
                      className={`flex-1 py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                        pdfOrientation === 'p'
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'hi' ? 'पोर्ट्रेट (खड़ा)' : 'Portrait (Vertical)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfOrientation('l')}
                      className={`flex-1 py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                        pdfOrientation === 'l'
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'hi' ? 'लैंडस्केप (चौड़ा)' : 'Landscape (Horizontal)'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1.5">{lang === 'hi' ? 'पेज मार्जिन (mm):' : 'Page Margin (mm):'}</label>
                  <select
                    value={pdfMargin}
                    onChange={(e) => setPdfMargin(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 font-bold"
                  >
                    <option value={0}>{lang === 'hi' ? 'जीरो मार्जिन (फुल पेज)' : 'Zero Margin (Full Page)'}</option>
                    <option value={10}>{lang === 'hi' ? 'स्टैंडर्ड मार्जिन (10mm)' : 'Standard Margin (10mm)'}</option>
                    <option value={20}>{lang === 'hi' ? 'वाइड मार्जिन (20mm)' : 'Wide Margin (20mm)'}</option>
                  </select>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {imgToPdfFiles.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-3/4 bg-slate-100 shadow-xs"
                  >
                    <img
                      src={item.url}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-1 left-1 bg-slate-900/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => setImgToPdfFiles(prev => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleImgToPdfDownload}
                disabled={isConvertingImgToPdf || imgToPdfFiles.length === 0}
                className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-black shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isConvertingImgToPdf ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'hi' ? 'प्रिंटेबल पीडीएफ तैयार हो रही है...' : 'Generating Printable PDF...'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? `हाई क्वालिटी पीडीएफ डाउनलोड करें (${imgToPdfFiles.length} पेज)`
                        : `Download High Quality PDF (${imgToPdfFiles.length} pages)`}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* 3. IMAGE MERGER */}
      {toolId === 'img-merger' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="join-img-input"
              multiple
              accept="image/*"
              onChange={handleJoinImgUpload}
              className="hidden"
            />
            <label
              htmlFor="join-img-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Layers className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'जोड़ने के लिए 2 या अधिक फोटो चुनें' : 'Select 2 or more Images to Join Together'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'आधार कार्ड आगे-पीछे या दो अलग फोटो को एक साथ जोड़ें' : 'Combine Aadhaar Front + Back, 2 photos, or comparison collages'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'फोटो चुनें' : 'Choose Images'}
              </span>
            </label>
          </div>

          {joinImages.length > 0 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold">
                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'लेआउट स्टाइल:' : 'Layout Style:'}</label>
                  <select
                    value={joinDirection}
                    onChange={(e: any) => setJoinDirection(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value="horizontal">{lang === 'hi' ? 'अगल-बगल (Side-by-Side)' : 'Side-by-Side (Horizontal)'}</option>
                    <option value="vertical">{lang === 'hi' ? 'ऊपर-नीचे (Stacked)' : 'Top & Bottom (Vertical)'}</option>
                    <option value="grid">{lang === 'hi' ? '2x2 ग्रिड कोलाज' : '2x2 Grid Collage'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'बॉर्डर चौड़ाई:' : 'Border Spacing:'}</label>
                  <select
                    value={joinBorderWidth}
                    onChange={(e) => setJoinBorderWidth(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value={0}>{lang === 'hi' ? 'कोई बॉर्डर नहीं (0px)' : 'No Border (0px)'}</option>
                    <option value={10}>{lang === 'hi' ? 'पतला बॉर्डर (10px)' : 'Thin Border (10px)'}</option>
                    <option value={24}>{lang === 'hi' ? 'चौड़ा बॉर्डर (24px)' : 'Wide Border (24px)'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'बॉर्डर का रंग:' : 'Border Color:'}</label>
                  <select
                    value={joinBorderColor}
                    onChange={(e) => setJoinBorderColor(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value="#ffffff">{lang === 'hi' ? 'सफेद बॉर्डर' : 'White Border'}</option>
                    <option value="#000000">{lang === 'hi' ? 'काला बॉर्डर' : 'Black Border'}</option>
                    <option value="#ea580c">{lang === 'hi' ? 'नारंगी बॉर्डर' : 'Orange Border'}</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerateJoinedImage}
                disabled={joinImages.length < 2}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'hi' ? 'जोड़ें और प्रीव्यू देखें' : 'Merge & Generate Preview'}</span>
              </button>

              {joinedImgResult && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 animate-in zoom-in-95">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    {lang === 'hi' ? 'मर्ज आउटपुट प्रीव्यू:' : 'Merged Output Preview:'}
                  </span>
                  <div className="rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center p-2 border border-slate-700">
                    <img
                      src={joinedImgResult}
                      alt="Joined result"
                      className="max-h-80 object-contain rounded-lg"
                    />
                  </div>
                  <a
                    href={joinedImgResult}
                    download="Merged_Image.jpg"
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'मर्ज की गई फोटो डाउनलोड करें (JPG)' : 'Download Merged Image (JPG)'}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 4. IMAGE COMPRESSOR */}
      {toolId === 'img-compressor' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="compress-img-input"
              accept="image/*"
              onChange={handleCompressUpload}
              className="hidden"
            />
            <label
              htmlFor="compress-img-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Minimize2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'कंप्रेस करने के लिए फोटो चुनें (KB साइज कम करें)' : 'Select Photo to Compress (Reduce File Size KB)'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? '5MB-10MB की भारी फोटो को 50KB-100KB में बदलें' : 'Shrink large camera photos into smooth 50KB - 200KB files'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'फोटो सेलेक्ट करें' : 'Select Photo'}
              </span>
            </label>
          </div>

          {compressImage && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>{lang === 'hi' ? `कंप्रेशन स्तर: ${Math.round((1 - compressQuality) * 100)}%` : `Compression Level: ${Math.round((1 - compressQuality) * 100)}%`}</span>
                  <span className="text-orange-600 font-mono">
                    {lang === 'hi' ? `मूल साइज: ${(compressImage.origSize / 1024).toFixed(1)} KB` : `Original Size: ${(compressImage.origSize / 1024).toFixed(1)} KB`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.95"
                  step="0.05"
                  value={compressQuality}
                  onChange={(e) => setCompressQuality(parseFloat(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                  <span>{lang === 'hi' ? 'छोटा फाइल साइज (ज्यादा कंप्रेस)' : 'Smallest Size (High Compress)'}</span>
                  <span>{lang === 'hi' ? 'उत्तम क्वालिटी (कम कंप्रेस)' : 'Best Quality (Low Compress)'}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunCompression}
                disabled={isCompressing}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isCompressing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'hi' ? 'फोटो कंप्रेस हो रही है...' : 'Compressing Image...'}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'फोटो कंप्रेस करें' : 'Compress Image Now'}</span>
                  </>
                )}
              </button>

              {compressedResult && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 animate-in zoom-in-95">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">{lang === 'hi' ? 'नया कंप्रेस्ड साइज:' : 'Compressed Size:'}</span>
                      <span className="text-2xl font-black text-emerald-400">
                        {(compressedResult.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 block">{lang === 'hi' ? 'बचत:' : 'Reduced:'}</span>
                      <span className="text-sm font-bold text-orange-400">
                        {(100 - (compressedResult.size / compressImage.origSize) * 100).toFixed(0)}% Smaller
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center p-2 border border-slate-700">
                    <img
                      src={compressedResult.url}
                      alt="Compressed result"
                      className="max-h-72 object-contain rounded-lg"
                    />
                  </div>

                  <a
                    href={compressedResult.url}
                    download={`Compressed_${(compressedResult.size / 1024).toFixed(0)}KB.jpg`}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'कंप्रेस्ड फोटो डाउनलोड करें' : 'Download Compressed Image'}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 5. PASSPORT PHOTO MAKER */}
      {toolId === 'passport-maker' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="passport-img-input"
              accept="image/*"
              onChange={handlePassportUpload}
              className="hidden"
            />
            <label
              htmlFor="passport-img-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Camera className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'अपनी सामने देखते हुए साफ फोटो अपलोड करें' : 'Upload Your Photo (Front Facing Portrait)'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? '4x6 या A4 फोटो पेपर पर 6, 8, 12 या 16 पासपोर्ट फोटो की शीट बनाएं' : 'Generate 6, 8, 12, or 16 passport size photos on a 4x6 / A4 sheet'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'पोर्ट्रेट फोटो चुनें' : 'Upload Portrait Photo'}
              </span>
            </label>
          </div>

          {passportPhoto && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold">
                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'फोटो की संख्या:' : 'Number of Photos:'}</label>
                  <select
                    value={passportCount}
                    onChange={(e) => setPassportCount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value={6}>6 Passport Photos</option>
                    <option value={8}>8 Passport Photos (Recommended)</option>
                    <option value={12}>12 Passport Photos</option>
                    <option value={16}>16 Passport Photos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'शीट साइज:' : 'Paper Sheet Size:'}</label>
                  <select
                    value={passportPaperSize}
                    onChange={(e: any) => setPassportPaperSize(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value="4x6">{lang === 'hi' ? '4 x 6 इंच फोटो पेपर (स्टूडियो)' : '4 x 6 Inch Photo Paper (Studio)'}</option>
                    <option value="a4">{lang === 'hi' ? 'A4 साइज फुल शीट' : 'A4 Size Full Sheet'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">{lang === 'hi' ? 'बैकग्राउंड का रंग:' : 'Background Color:'}</label>
                  <select
                    value={passportBgColor}
                    onChange={(e) => setPassportBgColor(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value="white">{lang === 'hi' ? 'सफेद (White - Standard)' : 'Clean White (Standard)'}</option>
                    <option value="blue">{lang === 'hi' ? 'स्टूडियो नीला (Blue)' : 'Studio Blue'}</option>
                    <option value="light-gray">{lang === 'hi' ? 'हल्का ग्रे (Light Gray)' : 'Light Gray'}</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGeneratePassportSheet}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'hi' ? 'प्रिंटेबल पासपोर्ट शीट तैयार करें' : 'Generate Print-Ready Passport Sheet'}</span>
              </button>

              {passportSheetResult && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 animate-in zoom-in-95">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    {lang === 'hi' ? 'प्रिंटेबल 300 DPI पासपोर्ट शीट:' : 'Printable 300 DPI Passport Sheet:'}
                  </span>
                  <div className="rounded-xl overflow-hidden bg-white p-2 flex items-center justify-center border border-slate-700">
                    <img
                      src={passportSheetResult}
                      alt="Passport Sheet"
                      className="max-h-80 object-contain shadow-md"
                    />
                  </div>
                  <a
                    href={passportSheetResult}
                    download={`Passport_Sheet_${passportCount}photos.jpg`}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'HD प्रिंटेबल शीट डाउनलोड करें (300 DPI)' : 'Download HD Printable Sheet (300 DPI JPG)'}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 6. GOVT JOB RESIZER */}
      {toolId === 'govt-resizer' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-xs text-orange-900 space-y-1">
            <span className="font-bold block">
              {lang === 'hi' ? '100% सरकारी भर्ती पोर्टलों के नियमों के अनुसार:' : '100% Compatible with Online Government Portals:'}
            </span>
            <p className="text-orange-800">
              {lang === 'hi'
                ? 'SSC CGL/CHSL/MTS, UPSC, UKSSSC, उत्तराखंड पुलिस, रेलवे RRB, NTA और अग्निवीर भर्ती हेतु ऑटोमैटिक साइज व पिक्सल सेट करता है।'
                : 'Auto-calibrates dimensions and file sizes for SSC CGL/CHSL/MTS, UPSC, UKSSSC, Uttarakhand Police, Railway RRB, and NTA exams.'}
            </p>
          </div>

          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="govt-resizer-input"
              accept="image/*"
              onChange={handleGovtUpload}
              className="hidden"
            />
            <label
              htmlFor="govt-resizer-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <FileBadge className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'अभ्यर्थी की फोटो या सिग्नेचर चुनें' : 'Upload Candidate Photo or Signature'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'फोटो 20KB-50KB या साइन 10KB-20KB में तुरंत फिक्स करें' : 'Auto resize to 20KB - 50KB (Photo) or 10KB - 20KB (Signature)'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'फोटो या साइन सेलेक्ट करें' : 'Select Photo or Signature'}
              </span>
            </label>
          </div>

          {govtImage && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                <div>
                  <label className="block text-slate-600 mb-1.5">{lang === 'hi' ? 'डॉक्यूमेंट का प्रकार:' : 'Target Document Type:'}</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGovtTargetType('photo')}
                      className={`flex-1 py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                        govtTargetType === 'photo'
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      📷 {lang === 'hi' ? 'फोटो (20KB - 50KB)' : 'Photo (20KB - 50KB)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setGovtTargetType('signature')}
                      className={`flex-1 py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                        govtTargetType === 'signature'
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      ✍️ {lang === 'hi' ? 'साइन (10KB - 20KB)' : 'Sign (10KB - 20KB)'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1.5">{lang === 'hi' ? 'परीक्षा मानक (Standard):' : 'Exam Form Standard:'}</label>
                  <select
                    value={govtExamPreset}
                    onChange={(e: any) => setGovtExamPreset(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-800"
                  >
                    <option value="ssc">SSC / UKSSSC Standard</option>
                    <option value="upsc">UPSC / State PSC Standard</option>
                    <option value="uksssc">Police &amp; Army Recruitment</option>
                    <option value="custom">Standard NTA / NEET / JEE</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGovtResizeRun}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>{lang === 'hi' ? 'पोर्टल मानक में रीसाइज करें' : 'Resize to Portal Exact Standard'}</span>
              </button>

              {govtResult && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 animate-in zoom-in-95">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs text-slate-400 block">{lang === 'hi' ? 'तैयार फाइल साइज:' : 'Output File Size:'}</span>
                      <span className="text-xl font-black text-emerald-400">
                        {(govtResult.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 block">{lang === 'hi' ? 'आयाम (Dimensions):' : 'Dimensions:'}</span>
                      <span className="text-xs font-mono text-orange-400 font-bold">
                        {govtResult.width} x {govtResult.height} px
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden bg-slate-800 p-3 flex items-center justify-center border border-slate-700">
                    <img
                      src={govtResult.url}
                      alt="Govt Resized"
                      className="max-h-60 object-contain rounded bg-white p-1"
                    />
                  </div>

                  <a
                    href={govtResult.url}
                    download={`Govt_${govtTargetType}_${(govtResult.size / 1024).toFixed(0)}KB.jpg`}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? `पोर्टल-रेडी ${govtTargetType === 'photo' ? 'फोटो' : 'सिग्नेचर'} डाउनलोड करें`
                        : `Download Portal-Ready ${govtTargetType === 'photo' ? 'Photo' : 'Signature'}`}
                    </span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 7. DOC SCANNER */}
      {toolId === 'doc-scanner-fx' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="doc-scan-input"
              accept="image/*"
              onChange={handleDocScanUpload}
              className="hidden"
            />
            <label
              htmlFor="doc-scan-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Sliders className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'डॉक्यूमेंट या पेज की फोटो अपलोड करें' : 'Upload Document or Book Page Photo'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'फोन कैमरे से खींची परछाईं वाली फोटो को साफ फोटोकॉपी स्कैन में बदलें' : 'Convert phone camera shadow/gray document photos into crisp photocopy scans'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'डॉक्यूमेंट फोटो चुनें' : 'Select Document Photo'}
              </span>
            </label>
          </div>

          {docScanImage && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-3 text-xs font-semibold">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDocScanFilter('bw')}
                    className={`py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                      docScanFilter === 'bw'
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'hi' ? 'फोटोकॉपी B&W' : 'Photocopy B&W'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocScanFilter('enhanced')}
                    className={`py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                      docScanFilter === 'enhanced'
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'hi' ? 'हाई कंट्रास्ट' : 'Enhanced Contrast'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocScanFilter('grayscale')}
                    className={`py-2 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                      docScanFilter === 'grayscale'
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'hi' ? 'ग्रेस्केल' : 'Clean Grayscale'}
                  </button>
                </div>

                {docScanFilter === 'bw' && (
                  <div className="space-y-1 pt-2">
                    <div className="flex justify-between text-slate-700">
                      <span>{lang === 'hi' ? `सफाई थ्रेसहोल्ड: ${docScanThreshold}` : `B&W Threshold: ${docScanThreshold}`}</span>
                      <span className="text-[11px] text-slate-500">{lang === 'hi' ? '(परछाईं हटाने हेतु खिसकाएं)' : '(Slide to eliminate shadows)'}</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="200"
                      value={docScanThreshold}
                      onChange={(e) => setDocScanThreshold(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleRunDocScan}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'hi' ? 'डॉक्यूमेंट को साफ व स्कैन करें' : 'Enhance & Scan Document'}</span>
              </button>

              {docScanResult && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 animate-in zoom-in-95">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    {lang === 'hi' ? 'साफ स्कैन किया गया परिणाम:' : 'Enhanced Document Result:'}
                  </span>
                  <div className="rounded-xl overflow-hidden bg-slate-800 p-2 flex items-center justify-center border border-slate-700">
                    <img
                      src={docScanResult}
                      alt="Scanned result"
                      className="max-h-80 object-contain rounded-lg"
                    />
                  </div>
                  <a
                    href={docScanResult}
                    download="Scanned_Document.jpg"
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'साफ स्कैन डाउनलोड करें' : 'Download Clean Scanned Document'}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 8. PDF SPLITTER */}
      {toolId === 'pdf-split' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="split-pdf-input"
              accept="application/pdf"
              onChange={handleSplitPdfUpload}
              className="hidden"
            />
            <label
              htmlFor="split-pdf-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <Scissors className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'स्प्लिट करने के लिए बड़ी पीडीएफ चुनें' : 'Select Multi-Page PDF to Split'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'मनचाहे पेज (जैसे पेज 1, 3 या 5-8) अलग करके नई पीडीएफ बनाएं' : 'Extract specific pages (e.g. Page 1, Page 3-5) into a new PDF'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'पीडीएफ फाइल चुनें' : 'Choose PDF File'}
              </span>
            </label>
          </div>

          {splitPdfFile && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 truncate">
                    📄 {splitPdfFile.name}
                  </span>
                  <span className="font-bold text-orange-600 bg-orange-100 px-2.5 py-1 rounded-lg">
                    {lang === 'hi' ? `कुल ${splitTotalPages} पेज` : `Total ${splitTotalPages} Pages`}
                  </span>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'निकालने वाले पेज नंबर दर्ज करें:' : 'Enter Page Numbers to Extract:'}
                  </label>
                  <input
                    type="text"
                    value={splitPageInput}
                    onChange={(e) => setSplitPageInput(e.target.value)}
                    placeholder="e.g. 1, 3, 5-8"
                    className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm outline-hidden focus:border-orange-500"
                  />
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    {lang === 'hi'
                      ? 'टिप: अलग पेजों के लिए कॉमा (1, 3) और लगातार पेजों के लिए हाइफ़न (2-5) का प्रयोग करें।'
                      : 'Tip: Use commas for individual pages (1, 3) and hyphens for page ranges (2-5).'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunSplitPdf}
                disabled={isSplittingPdf}
                className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSplittingPdf ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{lang === 'hi' ? 'पेज अलग किए जा रहे हैं...' : 'Extracting Selected Pages...'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'नई पीडीएफ अलग करके डाउनलोड करें' : 'Extract & Download New PDF'}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* 9. FORMAT CONVERTER */}
      {toolId === 'format-converter' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 sm:p-10 text-center bg-slate-50/70 hover:bg-orange-50/30 transition-all">
            <input
              type="file"
              id="conv-format-input"
              accept="image/*"
              onChange={handleConvUpload}
              className="hidden"
            />
            <label
              htmlFor="conv-format-input"
              className="cursor-pointer flex flex-col items-center justify-center space-y-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                <RefreshCw className="w-8 h-8" />
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 block">
                  {lang === 'hi' ? 'कन्वर्ट करने के लिए कोई भी फोटो चुनें (PNG, JPG, WEBP)' : 'Select Any Image to Convert (PNG, JPG, WEBP)'}
                </span>
                <span className="text-xs text-slate-500 mt-1 block">
                  {lang === 'hi' ? 'पीएनजी को जेपीजी में या वेबपी को पीएनजी में तुरंत बदलें' : 'Convert transparent PNG to JPG or modern WEBP instantly'}
                </span>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs sm:text-sm font-bold hover:bg-orange-700 shadow-md transition-all cursor-pointer">
                {lang === 'hi' ? 'फोटो सेलेक्ट करें' : 'Select Image'}
              </span>
            </label>
          </div>

          {convFile && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs font-semibold">
                <label className="block text-slate-700 mb-1.5">{lang === 'hi' ? 'नया टारगेट फॉर्मेट चुनें:' : 'Convert To Target Format:'}</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'image/jpeg', label: 'JPG / JPEG' },
                    { id: 'image/png', label: 'PNG' },
                    { id: 'image/webp', label: 'WEBP' },
                  ].map((fmt) => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setTargetFormat(fmt.id as any)}
                      className={`py-2.5 rounded-lg border text-center font-bold cursor-pointer transition-all ${
                        targetFormat === fmt.id
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunFormatConvert}
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>{lang === 'hi' ? 'इमेज फॉर्मेट तुरंत बदलें' : 'Convert Image Format Now'}</span>
              </button>

              {convertedUrl && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 animate-in zoom-in-95">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    {lang === 'hi' ? `कन्वर्शन पूरा हुआ (${targetFormat.split('/')[1].toUpperCase()}):` : `Conversion Complete (${targetFormat.split('/')[1].toUpperCase()}):`}
                  </span>
                  <div className="rounded-xl overflow-hidden bg-slate-800 p-2 flex items-center justify-center border border-slate-700">
                    <img
                      src={convertedUrl}
                      alt="Converted result"
                      className="max-h-72 object-contain rounded-lg"
                    />
                  </div>
                  <a
                    href={convertedUrl}
                    download={`Converted_Image.${targetFormat.split('/')[1]}`}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'कन्वर्ट की गई फोटो डाउनलोड करें' : 'Download Converted Image'}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* 10. QR CODE GENERATOR */}
      {toolId === 'qr-generator' && (
        <motion.div 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          {/* QR Type Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
            {[
              { id: 'upi', label: '💳 UPI Pay QR' },
              { id: 'whatsapp', label: '💬 WhatsApp Chat' },
              { id: 'url', label: '🔗 Website Link' },
              { id: 'text', label: '📝 Plain Text' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setQrType(t.id as any)}
                className={`py-2.5 px-3 rounded-xl border transition-all cursor-pointer ${
                  qrType === t.id
                    ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            {qrType === 'upi' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'UPI आईडी (VPA): *' : 'UPI ID (VPA): *'}
                  </label>
                  <input
                    type="text"
                    value={qrUpiId}
                    onChange={(e) => setQrUpiId(e.target.value)}
                    placeholder="e.g. 7830842056@okbizaxis"
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'दुकानदार / बिजनेस का नाम:' : 'Payee / Business Name:'}
                  </label>
                  <input
                    type="text"
                    value={qrPayeeName}
                    onChange={(e) => setQrPayeeName(e.target.value)}
                    placeholder="Dream Pixel Technology"
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'फिक्स अमाउंट (₹) (वैकल्पिक):' : 'Fixed Amount (₹) (Optional):'}
                  </label>
                  <input
                    type="number"
                    value={qrAmount}
                    onChange={(e) => setQrAmount(e.target.value)}
                    placeholder="Leave empty for scan & any amount"
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                  />
                </div>
              </div>
            )}

            {qrType === 'url' && (
              <div className="text-xs">
                <label className="block text-slate-700 font-bold mb-1">
                  {lang === 'hi' ? 'वेबसाइट / लिंक URL:' : 'Website / Page URL:'}
                </label>
                <input
                  type="url"
                  value={qrUrlInput}
                  onChange={(e) => setQrUrlInput(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                />
              </div>
            )}

            {qrType === 'whatsapp' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'व्हाट्सएप मोबाइल नंबर:' : 'WhatsApp Mobile Number:'}
                  </label>
                  <input
                    type="text"
                    value={qrWaPhone}
                    onChange={(e) => setQrWaPhone(e.target.value)}
                    placeholder="9412901832"
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {lang === 'hi' ? 'पहले से लिखा चैट मैसेज:' : 'Pre-filled Chat Message:'}
                  </label>
                  <input
                    type="text"
                    value={qrWaMsg}
                    onChange={(e) => setQrWaMsg(e.target.value)}
                    placeholder="Hello Dream Pixel..."
                    className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                  />
                </div>
              </div>
            )}

            {qrType === 'text' && (
              <div className="text-xs">
                <label className="block text-slate-700 font-bold mb-1">
                  {lang === 'hi' ? 'टेक्स्ट विवरण:' : 'Text Content to Encode:'}
                </label>
                <textarea
                  rows={3}
                  value={qrTextInput}
                  onChange={(e) => setQrTextInput(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-medium"
                />
              </div>
            )}
          </div>

          {/* QR Code Output Box */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-xl flex flex-col items-center">
              <QRCodeSVG
                id="workbench-qr-svg"
                value={getQrValue()}
                size={200}
                level="H"
                includeMargin={true}
              />
              <span className="text-[11px] font-bold text-slate-800 mt-2">
                {qrType === 'upi' ? `${qrPayeeName} (${qrUpiId})` : 'Scan with Any Phone Camera'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleDownloadQrPng}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'hi' ? 'प्रिंटेबल QR कोड डाउनलोड करें (PNG)' : 'Download Printable QR Code (PNG)'}</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* 11. AI PASSPORT PHOTO MAKER */}
      {toolId === 'ai-passport-photo' && (
        <AiPassportPhotoWorkbench onSuccess={triggerSuccessCelebration} />
      )}

      {/* 12. PRO UNIVERSAL FILE CONVERTER */}
      {toolId === 'pro-file-converter' && (
        <ProFileConverterWorkbench onSuccess={triggerSuccessCelebration} />
      )}

      {/* 13. PRO ID CARD PRINTER & SMART PVC SHEET */}
      {toolId === 'pro-id-card-printer' && (
        <ProIdCardPrinterWorkbench onSuccess={triggerSuccessCelebration} />
      )}

      {/* 14. CITIZEN GUIDES & BLOG KNOWLEDGE HUB */}
      {toolId === 'guide-and-blog' && (
        <GuideAndBlogWorkbench onSuccess={triggerSuccessCelebration} />
      )}

      {/* 15. PDF COMPRESSOR */}
      {toolId === 'pdf-compressor' && (
        <PdfCompressorWorkbench onSuccess={triggerSuccessCelebration} />
      )}
    </div>
  );
}
