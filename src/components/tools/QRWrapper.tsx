import React, { useState, useRef, useEffect, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Barcode from 'react-barcode';
import { 
  QrCode, 
  Barcode as BarcodeIcon, 
  Download, 
  Copy, 
  Check, 
  Camera, 
  Upload, 
  RefreshCw, 
  Wifi, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  Globe, 
  Type, 
  AlertCircle, 
  ExternalLink,
  Sliders,
  Sparkles
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { readBarcodesFromImageFile, readBarcodesFromImageData } from 'zxing-wasm';
import { useSettings } from '../../context/SettingsContext';

/**
 * Automatically normalizes Unicode numerals from various scripts (Bengali, Arabic, Devanagari, etc.)
 * to standard ASCII digits 0-9 for barcode and numerical processing.
 */
export function normalizeUnicodeDigits(str: string): string {
  if (!str) return '';
  return str.replace(/[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0E50-\u0E59\u0ED0-\u0ED9\uFF10-\uFF19]/g, (char) => {
    const code = char.charCodeAt(0);
    if (code >= 0x09E6 && code <= 0x09EF) return String(code - 0x09E6); // Bengali ০-৯
    if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660); // Arabic-Indic ٠-٩
    if (code >= 0x06F0 && code <= 0x06F9) return String(code - 0x06F0); // Eastern Arabic ۰-۹
    if (code >= 0x0966 && code <= 0x096F) return String(code - 0x0966); // Devanagari ०-९
    if (code >= 0xFF10 && code <= 0xFF19) return String(code - 0xFF10); // Fullwidth ０-９
    if (code >= 0x0A66 && code <= 0x0A6F) return String(code - 0x0A66); // Gurmukhi
    if (code >= 0x0AE6 && code <= 0x0AEF) return String(code - 0x0AE6); // Gujarati
    if (code >= 0x0B66 && code <= 0x0B6F) return String(code - 0x0B66); // Oriya
    if (code >= 0x0BE6 && code <= 0x0BEF) return String(code - 0x0BE6); // Tamil
    if (code >= 0x0C66 && code <= 0x0C6F) return String(code - 0x0C66); // Telugu
    if (code >= 0x0CE6 && code <= 0x0CEF) return String(code - 0x0CE6); // Kannada
    if (code >= 0x0D66 && code <= 0x0D6F) return String(code - 0x0D66); // Malayalam
    if (code >= 0x0E50 && code <= 0x0E59) return String(code - 0x0E50); // Thai
    if (code >= 0x0ED0 && code <= 0x0ED9) return String(code - 0x0ED0); // Lao
    return char;
  });
}

// Inner safe barcode error boundary
class SafeBarcodeRenderer extends React.Component<
  { value: string; format: string; width: number; height: number; displayValue: boolean },
  { hasError: boolean; errorMsg: string }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMsg: error?.message || 'Invalid barcode input' };
  }

  componentDidUpdate(prevProps: any) {
    if (prevProps.value !== this.props.value || prevProps.format !== this.props.format) {
      if (this.state.hasError) {
        this.setState({ hasError: false, errorMsg: '' });
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-center text-xs text-rose-500 bg-rose-50 dark:bg-rose-950/40 rounded-xl">
          Unable to render barcode with current input: {this.state.errorMsg}
        </div>
      );
    }

    return (
      // @ts-ignore
      <Barcode
        value={this.props.value}
        format={this.props.format as any}
        width={this.props.width}
        height={this.props.height}
        displayValue={this.props.displayValue}
        background="#ffffff"
        lineColor="#000000"
        margin={10}
      />
    );
  }
}

export default function QRWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const { playSound, triggerHaptic } = useSettings();

  const isBarcode = toolId === 'barcode-generator';
  const isScanner = toolId === 'qr-scanner';

  // Common state
  const [copied, setCopied] = useState(false);
  const [copiedResult, setCopiedResult] = useState(false);

  // QR Code Type Forms
  const [textInput, setTextInput] = useState('https://toolixa.app');
  const [urlInput, setUrlInput] = useState('https://');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiType, setWifiType] = useState('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  // Contact / vCard
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');

  // Email
  const [emailTo, setEmailTo] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Phone & SMS
  const [phoneNum, setPhoneNum] = useState('');
  const [smsNum, setSmsNum] = useState('');
  const [smsMsg, setSmsMsg] = useState('');

  // Barcode specific state
  const [barcodeRawInput, setBarcodeRawInput] = useState('1234567890');
  const [barcodeFormat, setBarcodeFormat] = useState('CODE128');
  const [barcodeWidth, setBarcodeWidth] = useState(2);
  const [barcodeHeight, setBarcodeHeight] = useState(80);
  const [barcodeShowText, setBarcodeShowText] = useState(true);

  // QR Design options
  const [qrSize, setQrSize] = useState(220);
  const [qrFgColor, setQrFgColor] = useState('#000000');
  const [qrBgColor, setQrBgColor] = useState('#ffffff');
  const [qrLevel, setQrLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');

  // Scanner state
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scanFormat, setScanFormat] = useState<string | null>(null);
  const [isScanningLive, setIsScanningLive] = useState(false);
  const [scannerError, setScannerError] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);
  const barcodeRef = useRef<HTMLDivElement>(null);

  // Compute final QR payload based on toolId
  const getQRPayload = (): string => {
    switch (toolId) {
      case 'url-to-qr':
        return urlInput || 'https://';
      case 'wifi-to-qr':
        return `WIFI:T:${wifiType};S:${wifiSsid};P:${wifiPassword};H:${wifiHidden ? 'true' : 'false'};;`;
      case 'contact-to-qr':
        return `BEGIN:VCARD\nVERSION:3.0\nN:${contactName}\nFN:${contactName}\nORG:${contactOrg}\nTEL:${contactPhone}\nEMAIL:${contactEmail}\nEND:VCARD`;
      case 'email-to-qr':
        return `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      case 'phone-to-qr':
        return `tel:${phoneNum}`;
      case 'sms-to-qr':
        return `smsto:${smsNum}:${smsMsg}`;
      default:
        return textInput || 'Toolixa';
    }
  };

  // Barcode input normalization and validation
  const normalizedBarcodeInput = normalizeUnicodeDigits(barcodeRawInput.trim());

  const validateBarcode = (val: string, format: string): { isValid: boolean; reason?: string } => {
    if (!val) {
      return { isValid: false, reason: 'Please enter a barcode value.' };
    }

    switch (format) {
      case 'CODE128':
        // Code 128 accepts ASCII 0-127
        // eslint-disable-next-line no-control-regex
        if (!/^[\x00-\x7F]+$/.test(val)) {
          return {
            isValid: false,
            reason: 'CODE128 only supports ASCII standard characters (Latin letters, numbers, and symbols).'
          };
        }
        return { isValid: true };
      case 'CODE39':
        if (!/^[0-9A-Z\-. $/+%]+$/i.test(val)) {
          return {
            isValid: false,
            reason: 'CODE39 only supports uppercase letters, digits (0-9), and characters: - . $ / + % space'
          };
        }
        return { isValid: true };
      case 'EAN13':
        if (!/^\d{12,13}$/.test(val)) {
          return { isValid: false, reason: 'EAN-13 requires exactly 12 or 13 digits (0-9).' };
        }
        return { isValid: true };
      case 'EAN8':
        if (!/^\d{7,8}$/.test(val)) {
          return { isValid: false, reason: 'EAN-8 requires exactly 7 or 8 digits (0-9).' };
        }
        return { isValid: true };
      case 'UPC':
        if (!/^\d{11,12}$/.test(val)) {
          return { isValid: false, reason: 'UPC-A requires exactly 11 or 12 digits (0-9).' };
        }
        return { isValid: true };
      case 'ITF14':
        if (!/^\d{13,14}$/.test(val)) {
          return { isValid: false, reason: 'ITF-14 requires 13 or 14 digits (0-9).' };
        }
        return { isValid: true };
      case 'pharmacode':
        if (!/^\d+$/.test(val) || parseInt(val, 10) < 3 || parseInt(val, 10) > 131070) {
          return { isValid: false, reason: 'Pharmacode requires a number between 3 and 131070.' };
        }
        return { isValid: true };
      default:
        return { isValid: true };
    }
  };

  const barcodeValidation = validateBarcode(normalizedBarcodeInput, barcodeFormat);

  // Copy helpers
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    playSound('success');
    triggerHaptic(40);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyResult = (text: string) => {
    navigator.clipboard.writeText(text);
    playSound('success');
    triggerHaptic(40);
    setCopiedResult(true);
    setTimeout(() => setCopiedResult(false), 2000);
  };

  // Download SVG / PNG for QR Code
  const downloadQRCode = (format: 'png' | 'svg') => {
    playSound('tap');
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector('svg');
    if (!svg) return;

    if (format === 'svg') {
      const svgData = new XMLSerializer().serializeToString(svg);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      const link = document.createElement('a');
      link.href = svgUrl;
      link.download = `qrcode-${Date.now()}.svg`;
      link.click();
      URL.revokeObjectURL(svgUrl);
    } else {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = qrSize + 40;
        canvas.height = qrSize + 40;
        if (ctx) {
          ctx.fillStyle = qrBgColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 20, 20);
          const pngUrl = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = `qrcode-${Date.now()}.png`;
          link.click();
        }
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  // Download Barcode
  const downloadBarcode = (format: 'png' | 'svg') => {
    playSound('tap');
    if (!barcodeRef.current) return;
    const svg = barcodeRef.current.querySelector('svg');
    if (!svg) return;

    if (format === 'svg') {
      const svgData = new XMLSerializer().serializeToString(svg);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      const link = document.createElement('a');
      link.href = svgUrl;
      link.download = `barcode-${normalizedBarcodeInput || 'code'}.svg`;
      link.click();
      URL.revokeObjectURL(svgUrl);
    } else {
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
          const pngUrl = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = `barcode-${normalizedBarcodeInput || 'code'}.png`;
          link.click();
        }
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  // Image Upload Scanner
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingFile(true);
    setScannerError(null);
    try {
      const results = await readBarcodesFromImageFile(file);
      if (results && results.length > 0) {
        playSound('success');
        triggerHaptic(50);
        setScanResult(results[0].text);
        setScanFormat(results[0].format || 'QR_CODE');
      } else {
        playSound('tap');
        setScannerError('No QR Code or Barcode detected in this image. Please try a clearer image.');
      }
    } catch (err: any) {
      setScannerError('Error processing image. Please try a different image.');
    } finally {
      setIsProcessingFile(false);
      e.target.value = '';
    }
  };

  // Live Camera Scanner loop
  const stopLiveScanner = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsScanningLive(false);
  }, []);

  const scanFrame = useCallback(async () => {
    if (!videoRef.current || videoRef.current.readyState < 2) {
      animFrameRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx && canvas.width > 0 && canvas.height > 0) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const results = await readBarcodesFromImageData(imgData);
        if (results && results.length > 0) {
          playSound('success');
          triggerHaptic(60);
          setScanResult(results[0].text);
          setScanFormat(results[0].format || 'BARCODE');
          stopLiveScanner();
          return;
        }
      }
    } catch (err) {
      // frame decoding error, continue loop
    }

    animFrameRef.current = requestAnimationFrame(scanFrame);
  }, [stopLiveScanner, playSound, triggerHaptic]);

  const startLiveScanner = async () => {
    playSound('tap');
    setScannerError(null);
    setScanResult(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setScannerError('Camera access is not supported by your browser.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });

      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsScanningLive(true);
      animFrameRef.current = requestAnimationFrame(scanFrame);
    } catch (err: any) {
      setScannerError('Camera permission denied or camera not available. You can also upload an image to scan.');
      setIsScanningLive(false);
    }
  };

  useEffect(() => {
    return () => {
      stopLiveScanner();
    };
  }, [stopLiveScanner]);

  // RENDER: QR SCANNER
  if (isScanner) {
    const isUrl = scanResult?.startsWith('http://') || scanResult?.startsWith('https://');
    return (
      <div className="space-y-4 max-w-md mx-auto">
        <div className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 mb-3">
            <Camera size={20} className="text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Scan QR Code or Barcode</h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">
            Use your device camera for real-time detection or upload an image from your gallery/files.
          </p>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {!isScanningLive ? (
              <button
                onClick={startLiveScanner}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-2xl transition-all shadow-xs active:scale-95"
              >
                <Camera size={16} />
                <span>Open Camera</span>
              </button>
            ) : (
              <button
                onClick={stopLiveScanner}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-2xl transition-all shadow-xs active:scale-95"
              >
                <RefreshCw size={16} className="animate-spin" />
                <span>Stop Camera</span>
              </button>
            )}

            <label className="flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold rounded-2xl transition-all cursor-pointer shadow-xs active:scale-95 text-center">
              <Upload size={16} />
              <span>{isProcessingFile ? 'Scanning...' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                disabled={isProcessingFile}
              />
            </label>
          </div>

          {/* Live Camera Viewport */}
          {isScanningLive && (
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video mb-4 border border-emerald-500/40">
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-dashed border-emerald-400/70 m-8 rounded-xl pointer-events-none animate-pulse" />
              <div className="absolute bottom-2 inset-x-0 text-center">
                <span className="text-[10px] bg-black/70 text-white px-3 py-1 rounded-full backdrop-blur-xs">
                  Align QR or Barcode inside the frame
                </span>
              </div>
            </div>
          )}

          {/* Error notice */}
          {scannerError && (
            <div className="p-3 mb-4 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs rounded-2xl border border-rose-200 dark:border-rose-900/40 flex items-start gap-2">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{scannerError}</span>
            </div>
          )}

          {/* Scanned Result Display */}
          {scanResult && (
            <div className="mt-4 p-4 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Scanned Result ({scanFormat || 'Detected'})
                </span>
                <button
                  onClick={() => handleCopyResult(scanResult)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
                >
                  {copiedResult ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedResult ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-3 bg-white dark:bg-zinc-900 rounded-xl text-xs font-mono break-all text-zinc-900 dark:text-zinc-100 max-h-40 overflow-y-auto border border-emerald-100 dark:border-emerald-900/40">
                {scanResult}
              </div>

              {isUrl && (
                <a
                  href={scanResult}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-xs"
                >
                  <ExternalLink size={13} />
                  <span>Open URL</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // RENDER: BARCODE GENERATOR
  if (isBarcode) {
    const hasUnicodeDifference = normalizedBarcodeInput !== barcodeRawInput.trim() && barcodeRawInput.trim() !== '';

    return (
      <div className="space-y-4 max-w-md mx-auto">
        {/* Input Card */}
        <div className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
              <BarcodeIcon size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Barcode Value</span>
            </label>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
              {barcodeFormat}
            </span>
          </div>

          <div className="space-y-1">
            <input
              type="text"
              value={barcodeRawInput}
              onChange={(e) => setBarcodeRawInput(e.target.value)}
              className="w-full text-base font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="e.g. 1234567890 or PRODUCT-01"
            />
            {hasUnicodeDifference && (
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium px-1 pt-1 flex items-center gap-1">
                <Sparkles size={12} />
                <span>Auto-normalized digits to standard ASCII: <strong>{normalizedBarcodeInput}</strong></span>
              </p>
            )}
          </div>

          {/* Validation Notice */}
          {!barcodeValidation.isValid && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs rounded-2xl border border-amber-200 dark:border-amber-900/40 space-y-1">
              <div className="flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 text-amber-600 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">{barcodeValidation.reason}</p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    1D Barcodes only support ASCII/Latin characters or numbers. For Unicode scripts (Bangla, Arabic, Hindi, emojis), use the <strong>QR Code Generator</strong> instead.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Barcode Format Selector */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mb-1 block">
                Barcode Standard
              </label>
              <select
                value={barcodeFormat}
                onChange={(e) => {
                  setBarcodeFormat(e.target.value);
                  playSound('tap');
                }}
                className="w-full bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="CODE128">CODE128 (Standard / Alpha-numeric)</option>
                <option value="CODE39">CODE39 (Industrial)</option>
                <option value="EAN13">EAN-13 (13 Digits Retail)</option>
                <option value="UPC">UPC-A (12 Digits Retail)</option>
                <option value="EAN8">EAN-8 (8 Digits)</option>
                <option value="ITF14">ITF-14 (Packaging)</option>
                <option value="pharmacode">Pharmacode (Medical)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mb-1 block">
                Bar Height ({barcodeHeight}px)
              </label>
              <input
                type="range"
                min="40"
                max="140"
                step="10"
                value={barcodeHeight}
                onChange={(e) => setBarcodeHeight(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-emerald-600 mt-2"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-zinc-800">
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                checked={barcodeShowText}
                onChange={(e) => setBarcodeShowText(e.target.checked)}
                className="w-4 h-4 rounded-md text-emerald-600 focus:ring-emerald-500 border-zinc-300"
              />
              <span>Display Text Below Barcode</span>
            </label>
          </div>
        </div>

        {/* Barcode Output Card */}
        <div className="bg-white dark:bg-zinc-900/90 p-6 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 flex flex-col items-center justify-center space-y-4">
          <div ref={barcodeRef} className="bg-white p-4 rounded-2xl shadow-xs border border-slate-100 max-w-full overflow-x-auto flex justify-center">
            {barcodeValidation.isValid ? (
              <SafeBarcodeRenderer
                value={normalizedBarcodeInput || 'BARCODE'}
                format={barcodeFormat}
                width={barcodeWidth}
                height={barcodeHeight}
                displayValue={barcodeShowText}
              />
            ) : (
              <div className="p-6 text-center text-xs text-amber-600 font-medium max-w-xs">
                Enter a valid value matching the {barcodeFormat} standard to generate barcode.
              </div>
            )}
          </div>

          {/* Download & Copy Buttons */}
          <div className="flex items-center gap-2 w-full pt-2">
            <button
              onClick={() => downloadBarcode('png')}
              disabled={!barcodeValidation.isValid}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shadow-xs active:scale-95"
            >
              <Download size={14} />
              <span>Download PNG</span>
            </button>

            <button
              onClick={() => downloadBarcode('svg')}
              disabled={!barcodeValidation.isValid}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 disabled:opacity-40 text-zinc-800 dark:text-zinc-200 text-xs font-bold rounded-xl transition-all shadow-xs active:scale-95"
            >
              <Download size={14} />
              <span>Download SVG</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // RENDER: QR CODE GENERATOR (With dedicated specialized tool layouts)
  const qrPayload = getQRPayload();

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Contextual Input Card based on toolId */}
      <div className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 space-y-4">
        {toolId === 'url-to-qr' && (
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
              <Globe size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Website URL</span>
            </label>
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="w-full text-sm font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="https://example.com"
            />
          </div>
        )}

        {toolId === 'wifi-to-qr' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Wifi size={16} className="text-emerald-600 dark:text-emerald-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Wi-Fi Network Details
              </label>
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Network Name (SSID)</label>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2.5 px-3 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="e.g. MyHome_WiFi"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Password</label>
              <input
                type="text"
                value={wifiPassword}
                onChange={(e) => setWifiPassword(e.target.value)}
                className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2.5 px-3 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Network password"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Encryption</label>
                <select
                  value={wifiType}
                  onChange={(e) => setWifiType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None (Open)</option>
                </select>
              </div>
              <div className="flex items-center pt-5">
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 cursor-pointer flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={wifiHidden}
                    onChange={(e) => setWifiHidden(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Hidden SSID</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {toolId === 'contact-to-qr' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <User size={16} className="text-emerald-600 dark:text-emerald-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Contact Card (vCard)
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Company</label>
                <input
                  type="text"
                  value={contactOrg}
                  onChange={(e) => setContactOrg(e.target.value)}
                  className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Acme Corp"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Phone</label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="+1 (555) 012-3456"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="john@example.com"
                />
              </div>
            </div>
          </div>
        )}

        {toolId === 'email-to-qr' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-emerald-600 dark:text-emerald-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Email Message QR
              </label>
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Recipient Email</label>
              <input
                type="email"
                value={emailTo}
                onChange={(e) => setEmailTo(e.target.value)}
                className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2.5 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="hello@example.com"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Subject</label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Inquiry / Feedback"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Body Text</label>
              <textarea
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                rows={2}
                className="w-full text-xs font-medium bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl p-2.5 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                placeholder="Hi, I wanted to reach out regarding..."
              />
            </div>
          </div>
        )}

        {toolId === 'phone-to-qr' && (
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
              <Phone size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
              className="w-full text-base font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="+1 234 567 8900"
            />
          </div>
        )}

        {toolId === 'sms-to-qr' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare size={16} className="text-emerald-600 dark:text-emerald-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                SMS Message QR
              </label>
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Recipient Phone Number</label>
              <input
                type="tel"
                value={smsNum}
                onChange={(e) => setSmsNum(e.target.value)}
                className="w-full text-xs font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2.5 px-3 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="+1 234 567 8900"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Pre-filled SMS Text</label>
              <textarea
                value={smsMsg}
                onChange={(e) => setSmsMsg(e.target.value)}
                rows={2}
                className="w-full text-xs font-medium bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl p-2.5 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                placeholder="Hello, please confirm my booking..."
              />
            </div>
          </div>
        )}

        {toolId === 'text-to-qr' && (
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
              <Type size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Text or Note Content</span>
            </label>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              rows={3}
              className="w-full text-xs font-medium bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl p-3.5 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              placeholder="Enter any text, notes, or Unicode scripts (Bangla, Arabic, Hindi, Emojis, etc.)"
            />
          </div>
        )}

        {/* Customization Details */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-zinc-800">
          <div>
            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Error Correction</label>
            <select
              value={qrLevel}
              onChange={(e) => setQrLevel(e.target.value as any)}
              className="w-full bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-xl py-2 px-3 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="L">Level L (7% recovery)</option>
              <option value="M">Level M (15% standard)</option>
              <option value="Q">Level Q (25% high)</option>
              <option value="H">Level H (30% best)</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 block mb-1">Foreground Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={qrFgColor}
                onChange={(e) => setQrFgColor(e.target.value)}
                className="w-8 h-8 rounded-lg cursor-pointer border-0 bg-transparent p-0"
              />
              <span className="text-xs font-mono text-zinc-600 dark:text-zinc-300 uppercase">{qrFgColor}</span>
            </div>
          </div>
        </div>
      </div>

      {/* QR Output Card */}
      <div className="bg-white dark:bg-zinc-900/90 p-6 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 flex flex-col items-center justify-center space-y-4">
        <div 
          ref={qrRef} 
          className="p-5 rounded-2xl shadow-xs border border-slate-100 flex items-center justify-center"
          style={{ backgroundColor: qrBgColor }}
        >
          <QRCodeSVG
            value={qrPayload || ' '}
            size={qrSize}
            fgColor={qrFgColor}
            bgColor={qrBgColor}
            level={qrLevel}
            marginSize={1}
          />
        </div>

        {/* Download & Copy Buttons */}
        <div className="flex items-center gap-2 w-full pt-2">
          <button
            onClick={() => downloadQRCode('png')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs active:scale-95"
          >
            <Download size={14} />
            <span>Download PNG</span>
          </button>

          <button
            onClick={() => downloadQRCode('svg')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold rounded-xl transition-all shadow-xs active:scale-95"
          >
            <Download size={14} />
            <span>Download SVG</span>
          </button>

          <button
            onClick={() => handleCopy(qrPayload)}
            className="inline-flex items-center justify-center p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl transition-all shadow-xs active:scale-95"
            title="Copy Encoded String"
          >
            {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
