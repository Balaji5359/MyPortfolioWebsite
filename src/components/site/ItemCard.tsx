import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Images } from 'lucide-react';
import Gallery, { Lightbox } from './Gallery';
import { media } from '@/lib/media';
import type { Item, LinkItem } from '@/data/types';

export const visible = (items: Item[] = []) => items.filter(i => !i.hidden);

export const LinkPill = ({ l }: { l: LinkItem }) =>
  l.url.startsWith('/')
    ? <Link to={l.url} className="link-arrow">{l.label} <ArrowUpRight className="h-3.5 w-3.5" /></Link>
    : <a href={l.url} target="_blank" rel="noopener noreferrer" className="link-arrow">{l.label} <ArrowUpRight className="h-3.5 w-3.5" /></a>;

export const Meta = ({ item }: { item: Item }) => (
  (item.date || item.location || item.org) ? (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      {item.org && <span className="font-medium text-foreground/80">{item.org}</span>}
      {item.date && <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{item.date}</span>}
      {item.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{item.location}</span>}
    </div>
  ) : null
);

/** General-purpose card for projects, events, talks, awards and activities. */
const Cover = ({ item }: { item: Item }) => {
  const [open, setOpen] = useState<number | null>(null);
  const imgs = item.images!;
  return (
    <>
      <button type="button" onClick={() => setOpen(0)} className="group relative block aspect-[16/9] w-full overflow-hidden bg-muted">
        <img src={media(imgs[0].src)} alt={imgs[0].caption || item.title} loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        {imgs.length > 1 && (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            <Images className="h-3.5 w-3.5" /> {imgs.length} photos
          </span>
        )}
      </button>
      {open !== null && <Lightbox images={imgs} index={open} onClose={() => setOpen(null)} />}
    </>
  );
};

const ItemCard = ({ item, layout = 'cover', clamp = true }: { item: Item; layout?: 'cover' | 'mosaic' | 'none'; clamp?: boolean }) => {
  const [more, setMore] = useState(false);
  const hasImgs = !!item.images?.length;
  const long = (item.description?.length || 0) > 220;
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      {layout === 'cover' && hasImgs && <Cover item={item} />}
      <div className="flex flex-1 flex-col gap-3 p-5">
      <div className="flex items-start gap-3">
        {item.image && <img src={media(item.image)} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-lg border border-border bg-white object-contain p-1" />}
        <div className="min-w-0 flex-1">
          {(item.category || item.subtitle) && (
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">{[item.category, item.subtitle].filter(Boolean).join(' · ')}</p>
          )}
          <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
        </div>
      </div>
      <Meta item={item} />
      {item.description && (
        <div>
          <p className={`text-sm leading-relaxed text-muted-foreground ${clamp && long && !more ? 'line-clamp-4' : ''}`}>{item.description}</p>
          {clamp && long && <button onClick={() => setMore(!more)} className="mt-1 text-xs font-semibold text-primary">{more ? 'Show less' : 'Read more'}</button>}
        </div>
      )}
      {!!item.points?.length && (more || !clamp || item.points.length <= 3) && (
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {item.points.map((p, i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />{p}</li>)}
        </ul>
      )}
      {item.video && <video src={media(item.video)} controls preload="none" className="w-full rounded-lg bg-black" />}
      {layout === 'mosaic' && <Gallery images={item.images} />}
      {!!item.tags?.length && (
        <div className="flex flex-wrap gap-1.5">{item.tags.slice(0, 8).map(t => <span key={t} className="chip">{t}</span>)}</div>
      )}
      {!!item.links?.length && (
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-1">{item.links.map(l => <LinkPill key={l.url + l.label} l={l} />)}</div>
      )}
      </div>
    </article>
  );
};

export default ItemCard;
