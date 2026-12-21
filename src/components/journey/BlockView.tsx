import { ArrowUpRight, BookOpen, Briefcase, CheckCircle2, Circle, Code2, Database, FileSpreadsheet, FileText, FlaskConical, GraduationCap, Library,
  Lightbulb, Link2, MapPin, Mic, Presentation, Star, Trophy, Users, Calendar, Wrench, Sprout, School, Handshake, BarChart3, Laptop, NotebookPen } from 'lucide-react';
import Gallery from '@/components/site/Gallery';
import { media } from '@/lib/media';
import { RichText } from './RichText';
import type { Block, ActivityKind } from '@/lib/journey';

export const kindStyle: Record<ActivityKind, { icon: typeof FileText; cls: string }> = {
  Coursework: { icon: School, cls: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300' },
  Research: { icon: FlaskConical, cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
  Publication: { icon: BookOpen, cls: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300' },
  Conference: { icon: Mic, cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
  Training: { icon: GraduationCap, cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
  Workshop: { icon: Wrench, cls: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300' },
  'Seminar / Talk': { icon: Presentation, cls: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300' },
  Teaching: { icon: Users, cls: 'bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300' },
  'Supervisor meeting': { icon: Briefcase, cls: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300' },
  'Project meeting': { icon: Handshake, cls: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300' },
  'Data analysis': { icon: BarChart3, cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
  Development: { icon: Laptop, cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
  Documentation: { icon: NotebookPen, cls: 'bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-300' },
  Reading: { icon: Library, cls: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300' },
  Fieldwork: { icon: Sprout, cls: 'bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-300' },
  Milestone: { icon: Trophy, cls: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300' },
};

const docIcon = (k?: string) => k === 'Sheet' ? FileSpreadsheet : k === 'Code' ? Code2 : k === 'Data' ? Database : k === 'Slides' ? Presentation : k === 'Link' ? Link2 : FileText;

const Paras = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`space-y-3 ${className}`}>
    {text.split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p.trim()}</p>)}
  </div>
);

const BlockView = ({ b }: { b: Block }) => {
  switch (b.type) {
    case 'heading':
      return b.text ? <h3 className="pt-2 font-serif text-xl font-semibold">{b.text}</h3> : null;
    case 'text':
      return b.text ? <RichText text={b.text} className="text-[15px] text-foreground/85" /> : null;
    case 'note':
      return b.text ? (
        <div className="flex gap-3 rounded-xl border-l-4 border-[hsl(var(--research))] bg-research-soft p-4">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-research" />
          <RichText text={b.text} className="text-sm text-foreground/85" />
        </div>
      ) : null;
    case 'tasks':
      return (
        <div>
          {b.title && <p className="mb-2 text-sm font-semibold">{b.title}</p>}
          <ul className="space-y-2.5">
            {b.items.filter(t => t.text).map((t, i) => (
              <li key={i}>
                <div className="flex gap-2.5 text-sm">
                  {t.done ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-research" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
                  <span className="font-medium">{t.text}</span>
                </div>
                {!!t.sub?.filter(Boolean).length && (
                  <ul className="ml-[26px] mt-1.5 space-y-1">
                    {t.sub.filter(Boolean).map((x, j) => <li key={j} className="flex gap-2 text-sm text-muted-foreground"><span>–</span>{x}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      );
    case 'highlights':
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {b.items.filter(Boolean).map((h, i) => (
            <div key={i} className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
              <Star className="mt-0.5 h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />{h}
            </div>
          ))}
        </div>
      );
    case 'activity': {
      const k = kindStyle[b.kind] || kindStyle.Research;
      return (
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-start gap-3">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${k.cls}`}><k.icon className="h-[18px] w-[18px]" /></span>
            <div className="min-w-0 flex-1">
              <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${k.cls}`}>{b.kind}</span>
              <p className="mt-1 font-semibold leading-snug">{b.title}</p>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                {b.date && <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{b.date}</span>}
                {b.place && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{b.place}</span>}
              </div>
              {b.description && <RichText text={b.description} className="mt-2 text-sm text-muted-foreground" />}
              {b.link && <a href={b.link} target="_blank" rel="noopener noreferrer" className="link-arrow mt-2">Open <ArrowUpRight className="h-3.5 w-3.5" /></a>}
            </div>
          </div>
          {!!b.images?.length && <Gallery images={b.images} variant="strip" className="mt-3" />}
        </div>
      );
    }
    case 'gallery':
      return b.images.length ? (
        <div>
          {b.title && <p className="mb-2 text-sm font-semibold">{b.title}</p>}
          <Gallery images={b.images} variant={b.layout || 'mosaic'} />
        </div>
      ) : null;
    case 'imagelink':
      return b.src ? (
        <a href={b.url || media(b.src)} target="_blank" rel="noopener noreferrer"
          className="group flex overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
          <img src={media(b.src)} alt={b.caption || ''} loading="lazy" className="h-24 w-32 shrink-0 object-cover sm:h-28 sm:w-44" />
          <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4">
            <span className="line-clamp-2 text-sm font-medium">{b.caption || 'Open'}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">Open link <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </span>
        </a>
      ) : null;
    case 'docs':
      return b.items.length ? (
        <div>
          {b.title && <p className="mb-2 text-sm font-semibold">{b.title}</p>}
          <div className="grid gap-2 sm:grid-cols-2">
            {b.items.filter(d => d.url).map((d, i) => {
              const Icon = docIcon(d.kind);
              return (
                <a key={i} href={media(d.url)} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{d.label || d.url}</span>
                    <span className="text-xs text-muted-foreground">{d.kind || 'Document'}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </a>
              );
            })}
          </div>
        </div>
      ) : null;
    case 'links':
      return b.items.length ? (
        <div>
          {b.title && <p className="mb-2 text-sm font-semibold">{b.title}</p>}
          <div className="flex flex-wrap gap-2">
            {b.items.filter(l => l.url).map((l, i) => (
              <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-outline px-3 py-1.5 text-xs">
                <Link2 className="h-3.5 w-3.5" />{l.label || l.url}
              </a>
            ))}
          </div>
        </div>
      ) : null;
  }
};

export default BlockView;
