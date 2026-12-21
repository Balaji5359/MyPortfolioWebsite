import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { media } from '@/lib/media';
import type { Media } from '@/data/types';

export const Lightbox = ({ images, index, onClose }: { images: Media[]; index: number; onClose: () => void }) => {
  const [i, setI] = useState(index);
  const n = images.length;
  const touch = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const go = (d: number) => setI(v => (v + d + n) % n);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [n, onClose]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { strip.current?.children[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }, [i]);
  const im = images[i];
  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-black/95" role="dialog" aria-modal="true" onClick={onClose}
      onTouchStart={e => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={e => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null; }}>
      <div className="flex items-center justify-between px-4 py-3 text-sm text-white/70">
        <span>{i + 1} / {n}</span>
        <button className="rounded-full p-1.5 text-white/80 hover:text-white" aria-label="Close"><X className="h-7 w-7" /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        {n > 1 && (
          <>
            <button className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:block" aria-label="Previous"
              onClick={e => { e.stopPropagation(); go(-1); }}><ChevronLeft className="h-7 w-7" /></button>
            <button className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:block" aria-label="Next"
              onClick={e => { e.stopPropagation(); go(1); }}><ChevronRight className="h-7 w-7" /></button>
          </>
        )}
        <img key={i} src={media(im.src)} alt={im.caption || ''} onClick={e => e.stopPropagation()} className="max-h-full max-w-full rounded-lg object-contain" />
      </div>
      {im.caption && <p className="px-4 pt-3 text-center text-sm text-white/90">{im.caption}</p>}
      {n > 1 && (
        <div ref={strip} className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3" onClick={e => e.stopPropagation()}>
          {images.map((t, j) => (
            <button key={j} onClick={() => setI(j)} className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 ${j === i ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={media(t.src)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Tile = ({ im, onClick, className = '', overlay }: { im: Media; onClick: () => void; className?: string; overlay?: React.ReactNode }) => (
  <button type="button" onClick={onClick}
    className={`group relative overflow-hidden rounded-xl bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}>
    <img src={media(im.src)} alt={im.caption || ''} loading="lazy" decoding="async"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
    {overlay}
  </button>
);

const More = ({ n }: { n: number }) => (
  <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/50 text-base font-semibold text-white"><Images className="h-5 w-5" />+{n}</span>
);

export type GalleryVariant = 'mosaic' | 'grid' | 'masonry' | 'strip';

/**
 * mosaic  – one large photo with two smaller ones beside it
 * grid    – even square tiles, responsive columns
 * masonry – natural heights in columns, with captions
 * strip   – a row of four small thumbnails
 */
const Gallery = ({ images, variant = 'mosaic', max, className = '' }: { images?: Media[]; variant?: GalleryVariant; max?: number; className?: string }) => {
  const [open, setOpen] = useState<number | null>(null);
  if (!images?.length) return null;
  const n = images.length;
  const box = open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} />;

  if (variant === 'mosaic') {
    if (n === 1) return <><Tile im={images[0]} onClick={() => setOpen(0)} className={`block aspect-video w-full ${className}`} />{box}</>;
    if (n === 2) return (
      <><div className={`grid grid-cols-2 gap-2 ${className}`}>{images.map((im, i) => <Tile key={i} im={im} onClick={() => setOpen(i)} className="aspect-[4/3]" />)}</div>{box}</>
    );
    return (
      <>
        <div className={`grid aspect-[16/10] grid-cols-3 grid-rows-2 gap-2 ${className}`}>
          <Tile im={images[0]} onClick={() => setOpen(0)} className="col-span-2 row-span-2" />
          <Tile im={images[1]} onClick={() => setOpen(1)} />
          <Tile im={images[2]} onClick={() => setOpen(2)} overlay={n > 3 ? <More n={n - 3} /> : undefined} />
        </div>
        {box}
      </>
    );
  }

  if (variant === 'masonry') return (
    <>
      <div className={`columns-2 gap-2 sm:columns-3 ${className}`}>
        {images.slice(0, max ?? n).map((im, i) => (
          <button key={i} type="button" onClick={() => setOpen(i)} className="group mb-2 block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted text-left">
            <img src={media(im.src)} alt={im.caption || ''} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
            {im.caption && <span className="block px-2 py-1.5 text-xs text-muted-foreground">{im.caption}</span>}
          </button>
        ))}
      </div>
      {box}
    </>
  );

  const limit = max ?? (variant === 'strip' ? 4 : 8);
  const shown = images.slice(0, limit);
  const extra = n - shown.length;
  const cols = variant === 'strip' ? 'grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';
  return (
    <>
      <div className={`grid gap-2 ${cols} ${className}`}>
        {shown.map((im, i) => (
          <Tile key={i} im={im} onClick={() => setOpen(i)} className="aspect-square"
            overlay={i === shown.length - 1 && extra > 0 ? <More n={extra} /> : undefined} />
        ))}
      </div>
      {box}
    </>
  );
};

export default Gallery;
