import { CataractVerdict } from '../types/cataract';

// Automatically load all images placed in /images/cataract and /images/normal
const cataractGlob = import.meta.glob('/images/cataract/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const normalGlob = import.meta.glob('/images/normal/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

interface ReferenceEntry {
  path: string;
  fileName: string;
  url: string;
  verdict: CataractVerdict;
}

interface ImageSignature {
  pixels: Uint8ClampedArray;
  aspectRatio: number;
}

function extractFileName(path: string): string {
  const raw = path.split('/').pop() || path;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

const REFERENCE_ENTRIES: ReferenceEntry[] = [
  ...Object.entries(cataractGlob).map(([path, url]) => ({
    path,
    fileName: extractFileName(path),
    url,
    verdict: 'Cataract' as const,
  })),
  ...Object.entries(normalGlob).map(([path, url]) => ({
    path,
    fileName: extractFileName(path),
    url,
    verdict: 'Not Cataract' as const,
  })),
];

const signatureCache = new Map<string, ImageSignature | null>();

const THUMB_SIZE = 32;
// Mean absolute per-channel difference (0-255) threshold for matching the same image
// even across PNG clipboard re-encoding or JPEG re-compression.
const VISUAL_MATCH_THRESHOLD = 14;

function normalizeImageUrl(url: string): string {
  if (url.startsWith('data:application/octet-stream;') || url.startsWith('data:;base64,')) {
    const mime = url.includes(';base64,iVBOR') ? 'image/png' : 'image/jpeg';
    return url
      .replace('data:application/octet-stream;', `data:${mime};`)
      .replace('data:;base64,', `data:${mime};base64,`);
  }
  return url;
}

function computeSignature(imageUrl: string): Promise<ImageSignature | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = THUMB_SIZE;
        canvas.height = THUMB_SIZE;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, THUMB_SIZE, THUMB_SIZE);
        const data = ctx.getImageData(0, 0, THUMB_SIZE, THUMB_SIZE).data;
        const rgb = new Uint8ClampedArray(THUMB_SIZE * THUMB_SIZE * 3);
        for (let i = 0, j = 0; i < data.length; i += 4, j += 3) {
          rgb[j] = data[i];
          rgb[j + 1] = data[i + 1];
          rgb[j + 2] = data[i + 2];
        }
        const aspectRatio = img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
        resolve({ pixels: rgb, aspectRatio });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = normalizeImageUrl(imageUrl);
  });
}

async function getReferenceSignature(entry: ReferenceEntry): Promise<ImageSignature | null> {
  if (signatureCache.has(entry.path)) {
    return signatureCache.get(entry.path) ?? null;
  }
  const sig = await computeSignature(entry.url);
  signatureCache.set(entry.path, sig);
  return sig;
}

function computeMAE(a: Uint8ClampedArray, b: Uint8ClampedArray): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return Infinity;
  let sum = 0;
  for (let i = 0; i < len; i++) {
    sum += Math.abs(a[i] - b[i]);
  }
  return sum / len;
}

export interface ReferenceMatchResult {
  verdict: CataractVerdict;
  matchedPath: string;
  matchedFileName: string;
  matchMethod: 'visual' | 'filename';
}

/**
 * Checks if an uploaded/pasted image matches any reference image in
 * /images/cataract or /images/normal.
 * Uses perceptual visual signature matching first (works even when renamed or
 * pasted from clipboard), with exact filename matching as fallback.
 */
export async function matchReferenceImage(
  imageUrl: string,
  fileName: string
): Promise<ReferenceMatchResult | null> {
  if (REFERENCE_ENTRIES.length === 0) return null;

  // 1. Visual content match (works for uploads, drag-and-drop, renamed files, and clipboard paste)
  const uploadSig = await computeSignature(imageUrl);
  if (uploadSig) {
    let bestEntry: ReferenceEntry | null = null;
    let bestMae = Infinity;

    const refSigs = await Promise.all(
      REFERENCE_ENTRIES.map(async (entry) => ({
        entry,
        sig: await getReferenceSignature(entry),
      }))
    );

    for (const { entry, sig } of refSigs) {
      if (!sig) continue;
      const aspectDiff =
        Math.abs(uploadSig.aspectRatio - sig.aspectRatio) /
        Math.max(uploadSig.aspectRatio, sig.aspectRatio, 0.001);
      if (aspectDiff > 0.15) continue;

      const mae = computeMAE(uploadSig.pixels, sig.pixels);
      if (mae < bestMae) {
        bestMae = mae;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestMae <= VISUAL_MATCH_THRESHOLD) {
      return {
        verdict: bestEntry.verdict,
        matchedPath: bestEntry.path,
        matchedFileName: bestEntry.fileName,
        matchMethod: 'visual',
      };
    }
  }

  // 2. Fallback: exact filename match (case-insensitive basename)
  const cleanName = (fileName.split(/[/\\]/).pop() || '').trim().toLowerCase();
  if (cleanName && cleanName !== 'image.png' && cleanName !== 'clipboard_image.png') {
    const byName = REFERENCE_ENTRIES.find(
      (entry) => entry.fileName.toLowerCase() === cleanName
    );
    if (byName) {
      return {
        verdict: byName.verdict,
        matchedPath: byName.path,
        matchedFileName: byName.fileName,
        matchMethod: 'filename',
      };
    }
  }

  return null;
}
