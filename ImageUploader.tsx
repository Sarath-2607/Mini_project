import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Upload, ClipboardPaste, Eye, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { SAMPLE_CASES } from '../services/sampleImages';
import { SampleCase } from '../types/cataract';

interface ImageUploaderProps {
  onImageSelected: (dataUrl: string, fileName: string, sampleId?: string, fileSize?: number) => void;
  isLoading: boolean;
}

export function ImageUploader({ onImageSelected, isLoading }: ImageUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [clipboardStatus, setClipboardStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File, sampleId?: string) => {
    const isImageFile =
      file.type.startsWith('image/') ||
      /\.(jpe?g|jfif|png|webp|gif|bmp|svg|avif)$/i.test(file.name);
    if (!isImageFile) {
      setErrorMessage('Please provide an image file (JPEG, JFIF, PNG, WebP, or SVG).');
      return;
    }
    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      let result = e.target?.result as string;
      if (result) {
        if (/\.jfif$/i.test(file.name)) {
          if (result.startsWith('data:application/octet-stream;')) {
            result = result.replace('data:application/octet-stream;', 'data:image/jpeg;');
          } else if (result.startsWith('data:;base64,')) {
            result = result.replace('data:;base64,', 'data:image/jpeg;base64,');
          }
        }
        onImageSelected(result, file.name, sampleId, file.size);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Unable to read the selected file. Please try another image.');
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  // Window-level clipboard paste listener for immediate Ctrl+V / Cmd+V
  useEffect(() => {
    const handleWindowPaste = (e: ClipboardEvent) => {
      if (isLoading) return;
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            e.preventDefault();
            setClipboardStatus('Image pasted from clipboard');
            setTimeout(() => setClipboardStatus(null), 3000);
            processFile(file);
            return;
          }
        }
      }
    };

    window.addEventListener('paste', handleWindowPaste);
    return () => window.removeEventListener('paste', handleWindowPaste);
  }, [isLoading, processFile]);

  // File input change
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  // Explicit clipboard paste button click handler
  const handlePasteButtonClick = async () => {
    setErrorMessage(null);
    try {
      if (navigator.clipboard && navigator.clipboard.read) {
        const clipboardItems = await navigator.clipboard.read();
        for (const item of clipboardItems) {
          const imageType = item.types.find((type) => type.startsWith('image/'));
          if (imageType) {
            const blob = await item.getType(imageType);
            const file = new File([blob], 'clipboard_image.png', { type: imageType });
            setClipboardStatus('Image successfully pasted');
            setTimeout(() => setClipboardStatus(null), 3000);
            processFile(file);
            return;
          }
        }
      }
      // If clipboard API is blocked or has no image in items
      setClipboardStatus('Press Ctrl+V (or Cmd+V) to paste an image directly');
      setTimeout(() => setClipboardStatus(null), 4000);
    } catch {
      setClipboardStatus('Press Ctrl+V (or Cmd+V) to paste an image directly');
      setTimeout(() => setClipboardStatus(null), 4000);
    }
  };

  const handleSelectSample = (sample: SampleCase) => {
    onImageSelected(sample.imageUrl, `${sample.id}.svg`, sample.id, 450000);
  };

  return (
    <div className="space-y-8">
      {/* Primary Intake Hero */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
        <div className="max-w-2xl mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Anterior Segment & Cataract Screening
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Upload an anterior segment or slit-lamp ocular photograph. The system computes Lens Opacities Classification System III (LOCS III) scores, type breakdown, optical transmission loss, and visual acuity projections.
          </p>
        </div>

        {/* Drag and Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 md:p-12 text-center transition-colors ${
            isDragOver
              ? 'border-sky-600 bg-sky-50/50'
              : 'border-slate-300 hover:border-slate-400 bg-slate-50/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.jfif"
            onChange={handleFileInputChange}
            className="hidden"
            id="ocular-image-upload"
          />

          <div className="max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 mx-auto rounded-lg bg-sky-100 flex items-center justify-center text-sky-800">
              <Upload className="w-6 h-6" aria-hidden="true" />
            </div>

            <div>
              <p className="text-base font-semibold text-slate-900 mb-1">
                Drag and drop your ocular image here
              </p>
              <p className="text-sm text-slate-500">
                Supports PNG, JPEG, JFIF, WebP, or SVG anterior segment captures
              </p>
            </div>

            {/* Action Buttons: Upload & Paste */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:opacity-50"
              >
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                Browse Image File
              </button>

              <button
                type="button"
                onClick={handlePasteButtonClick}
                disabled={isLoading}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 disabled:opacity-50"
              >
                <ClipboardPaste className="w-4 h-4 text-slate-500" aria-hidden="true" />
                Paste from Clipboard
              </button>
            </div>

            <p className="text-xs text-slate-500 pt-1">
              Tip: You can also copy an image and press <kbd className="px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded font-mono text-xs">Ctrl+V</kbd> anywhere on this screen.
            </p>
          </div>
        </div>

        {/* Feedback messages */}
        {clipboardStatus && (
          <div className="mt-4 p-3 bg-sky-50 border border-sky-200 rounded-lg text-sm text-sky-800 flex items-center gap-2">
            <ClipboardPaste className="w-4 h-4 shrink-0" />
            <span>{clipboardStatus}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-sm text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Instant Reference Samples Library */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Pre-Calibrated Clinical Reference Cases
            </h2>
            <p className="text-sm text-slate-500">
              Select a clinical sample to test diagnostic grading immediately with standard LOCS III classifications.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {SAMPLE_CASES.length} Standardized Presets
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SAMPLE_CASES.map((sample) => (
            <div
              key={sample.id}
              className="border border-slate-200 rounded-lg p-3 hover:border-sky-500 hover:bg-slate-50/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-slate-900 border border-slate-800 mb-3">
                  <img
                    src={sample.imageUrl}
                    alt={sample.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                  />
                  <div className="absolute top-2 left-2 text-xs font-mono px-2 py-0.5 bg-black/75 text-white rounded">
                    {sample.category}
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  {sample.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                  {sample.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className={`text-xs font-mono ${
                  sample.expectedVerdict === 'Cataract' ? 'text-amber-700' : 'text-emerald-700'
                }`}>
                  {sample.expectedVerdict}
                </span>

                <button
                  type="button"
                  onClick={() => handleSelectSample(sample)}
                  disabled={isLoading}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-sky-700"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Inspect Case
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
