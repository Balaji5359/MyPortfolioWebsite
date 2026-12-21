import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Lock, Unlock, Plus, ChevronDown, Pencil, Trash2, Loader2 } from 'lucide-react';
import { useSite } from '@/lib/content';
import { ACTIVITY_KINDS, PREFIX, keyFor, type ActivityKind, type PhdMonth } from '@/lib/phd';
import BlockView, { kindStyle } from '@/components/phd/BlockView';
import MonthEditor from '@/components/phd/MonthEditor';

const MonthCard = ({ m, index, defaultOpen, onEdit }: { m: PhdMonth; index: number; defaultOpen: boolean; onEdit: () => void }) => {
  const { isAdmin, removeRaw } = useSite();
  const [open, setOpen] = useState(defaultOpen);
  const [busy, setBusy] = useState(false);
  const kinds = Array.from(new Set(m.blocks.filter(b => b.type === 'activity').map(b => (b as { kind: ActivityKind }).kind)));
  const photos = m.blocks.reduce((a, b) => a + (b.type === 'gallery' ? b.images.length : b.type === 'activity' ? (b.images?.length || 0) : b.type === 'imagelink' ? 1 : 0), 0);
  const del = async () => {
    if (!confirm(`Delete ${m.period}? This cannot be undone.`)) return;
    setBusy(true); try { await removeRaw(keyFor(m.id)); } finally { setBusy(false); }
  };
  return (
    <article className="card-surface overflow-hidden">
      <div className="flex items-start gap-3 p-4 sm:gap-4 sm:p-6">
        <button onClick={() => setOpen(!open)} className="flex min-w-0 flex-1 items-start gap-3 text-left sm:gap-4">
          <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span className="text-[10px] font-semibold uppercase leading-none">{m.period.slice(0, 3)}</span>
            <span className="text-sm font-bold leading-tight">{m.id.slice(2, 4)}</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Month {index} · {m.period}</span>
              {photos > 0 && <span className="chip">{photos} photos</span>}
            </span>
            <span className="mt-1 block text-lg font-semibold leading-snug">{m.title || m.period}</span>
            {!open && m.summary && <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">{m.summary}</span>}
            {(!!m.focus?.length || kinds.length > 0) && (
              <span className="mt-2 flex flex-wrap gap-1.5">
                {kinds.map(k => <span key={k} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${kindStyle[k]?.cls}`}>{k}</span>)}
                {m.focus?.filter(Boolean).map(f => <span key={f} className="chip">{f}</span>)}
              </span>
            )}
          </span>
        </button>
        <div className="flex shrink-0 items-center gap-1">
          {isAdmin && (
            <>
              <button onClick={onEdit} className="rounded-lg p-2 text-primary hover:bg-primary/10" title="Edit"><Pencil className="h-4 w-4" /></button>
              <button onClick={del} className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" title="Delete">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}</button>
            </>
          )}
          <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted" aria-label={open ? 'Collapse' : 'Expand'}>
            <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
      {open && (
        <div className="space-y-5 border-t border-border px-4 py-5 sm:px-6 sm:py-6">
          {m.summary && <p className="whitespace-pre-line text-[15px] leading-relaxed text-foreground/85">{m.summary}</p>}
          {m.blocks.map(b => <BlockView key={b.id} b={b} />)}
          {m.updatedAt && <p className="pt-2 text-right text-xs text-muted-foreground">Updated {new Date(m.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
        </div>
      )}
    </article>
  );
};

const PhDJourney = () => {
  const { raw, isAdmin, logout, setLoginOpen, loaded, content } = useSite();
  const [editing, setEditing] = useState<PhdMonth | 'new' | null>(null);
  const [filter, setFilter] = useState<ActivityKind | 'All'>('All');

  const months = useMemo(() => Object.entries(raw)
    .filter(([k, v]) => k.startsWith(PREFIX) && v && typeof v === 'object')
    .map(([, v]) => v as PhdMonth)
    .sort((a, b) => b.id.localeCompare(a.id)), [raw]);

  const counts = useMemo(() => {
    const c: Partial<Record<ActivityKind, number>> = {};
    months.forEach(m => m.blocks.forEach(b => { if (b.type === 'activity') c[b.kind] = (c[b.kind] || 0) + 1; }));
    return c;
  }, [months]);

  const shown = filter === 'All' ? months : months.filter(m => m.blocks.some(b => b.type === 'activity' && b.kind === filter));
  const stat = (k: ActivityKind[]) => k.reduce((a, x) => a + (counts[x] || 0), 0);

  return (
    <div className="bg-muted/30 pb-20">
      <div className="container-page max-w-4xl pt-8 sm:pt-10">
        <Link to="/" className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><GraduationCap className="h-5 w-5" /></span>
              <span className="chip-research">Computer Science & Information Systems</span>
            </div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">PhD Journey</h1>
            <p className="mt-2 max-w-xl text-muted-foreground">
              A month-by-month record of my PhD at {content.profile.affiliation.replace(/^.*?,\s*/, '')}: coursework, research, papers, conferences, trainings, photos and documents.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {isAdmin ? (
              <>
                <button onClick={() => setEditing('new')} className="btn-primary"><Plus className="h-4 w-4" /> Add month</button>
                <button onClick={logout} className="btn-outline px-3"><Unlock className="h-4 w-4 text-emerald-600" /> Admin</button>
              </>
            ) : (
              <button onClick={() => setLoginOpen(true)} className="btn-outline px-3"><Lock className="h-4 w-4 text-muted-foreground" /> Admin</button>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {[
            { v: months.length, l: 'Months logged' },
            { v: stat(['Publication']), l: 'Publications' },
            { v: stat(['Conference', 'Seminar / Talk']), l: 'Conferences & talks' },
            { v: stat(['Training', 'Workshop', 'Coursework']), l: 'Courses & trainings' },
          ].map(s => (
            <div key={s.l} className="card-surface px-4 py-3 text-center">
              <p className="font-serif text-2xl font-semibold text-primary">{s.v}</p>
              <p className="text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>

        {Object.keys(counts).length > 0 && (
          <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {(['All', ...ACTIVITY_KINDS.filter(k => counts[k])] as const).map(k => (
              <button key={k} onClick={() => setFilter(k)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium ${filter === k ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground'}`}>
                {k}{k !== 'All' && <span className="ml-1 opacity-70">{counts[k]}</span>}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-4">
          {!loaded ? (
            <div className="flex justify-center py-16"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
          ) : shown.length ? (
            shown.map((m, i) => <MonthCard key={m.id} m={m} index={months.length - months.indexOf(m)} defaultOpen={i === 0} onEdit={() => setEditing(m)} />)
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <GraduationCap className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
              <p className="font-medium">The first month will appear here in January 2027.</p>
              <p className="mt-1 text-sm text-muted-foreground">Coursework, research progress, papers, conferences and trainings, logged every month.</p>
              {isAdmin && <button onClick={() => setEditing('new')} className="btn-primary mt-5"><Plus className="h-4 w-4" /> Add first month</button>}
            </div>
          )}
        </div>
      </div>
      {editing && (
        <MonthEditor existing={editing === 'new' ? undefined : editing} takenIds={months.map(m => m.id)} onClose={() => setEditing(null)} />
      )}
    </div>
  );
};

export default PhDJourney;
