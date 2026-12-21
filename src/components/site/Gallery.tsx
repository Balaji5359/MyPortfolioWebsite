import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { media } from '@/lib/media';
import type { Media } from '@/data/types';

export const Lightbox = ({ images, index, onClose }: { images: Media[]; index: number; onClose: () => void }) => {
  const [i, setI] = useState(index);
  const n = images.length;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI(v => (v + 1) % n);
      if (e.key === 'ArrowLeft') setI(v => (v - 1 + n) % n);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [n, onClose]);
  const im = images[i];
  return (
    <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/95 p-3 sm:p-6" onClick={onClose} role="dialog" aria-modal="true">
      <button className="absolute right-3 top-3 rounded-full p-2 text-white/80 hover:text-white" aria-label="Close"><X className="h-7 w-7" /></button>
      {n > 1 && (
        <>
          <button className="absolute left-1 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white sm:left-4" aria-label="Previous"
            onClick={e => { e.stopPropagation(); setI((i - 1 + n) % n); }}><ChevronLeft className="h-9 w-9" /></button>
          <button className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white sm:right-4" aria-label="Next"
            onClick={e => { e.stopPropagation(); setI((i + 1) % n); }}><ChevronRight className="h-9 w-9" /></button>
        </>
      )}
      <img src={media(im.src)} alt={im.caption || ''} onClick={e => e.stopPropagation()} className="max-h-[78vh] max-w-full rounded-lg object-contain" />
      <p className="mt-3 max-w-2xl text-center text-sm text-white/90">
        {im.caption} <span className="ml-2 text-white/50">{i + 1} / {n}</span>
      </p>
    </div>
  );
};

/** Thumbnail strip: shows up to `max` photos and a "+N" tile; any click opens the lightbox. */
const Gallery = ({ images, max = 4, className = '' }: { images?: Media[]; max?: number; className?: string }) => {
  const [open, setOpen] = useState<number | null>(null);
  if (!images?.length) return null;
  const shown = images.slice(0, max);
  const extra = images.length - shown.length;
  return (
    <>
      <div className={`grid gap-1.5 ${['', 'grid-cols-1', 'grid-cols-2', 'grid-cols-3'][shown.length] || 'grid-cols-4'} ${className}`}>
        {shown.map((im, i) => (
          <button key={i} type="button" onClick={() => setOpen(i)}
            className={`group relative ${shown.length === 1 ? 'aspect-video' : 'aspect-square'} overflow-hidden rounded-lg bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
            <img src={media(im.src)} alt={im.caption || ''} loading="lazy" decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            {i === shown.length - 1 && extra > 0 && (
              <span className="absolute inset-0 flex items-center justify-center gap-1 bg-black/55 text-sm font-semibold text-white">
                <Images className="h-4 w-4" />+{extra}
              </span>
            )}
          </button>
        ))}
      </div>
      {open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Gallery;
