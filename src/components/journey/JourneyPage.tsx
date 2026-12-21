import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap, FlaskConical, Lock, Unlock, Plus, ChevronDown, Pencil, Trash2, Loader2, Star, X, CalendarRange, NotebookText, PenSquare, Hourglass } from 'lucide-react';
import { useSite } from '@/lib/content';
import { deleteCard } from '@/lib/jrfApi';
import { ACTIVITY_KINDS, currentMonthId, monthKey, monthLabel, monthsSince, yearKey, yearOf, type ActivityKind, type JourneyConfig, type JourneyMonth, type YearSummary } from '@/lib/journey';
import { RichText, RichTextEditor } from './RichText';
import { useJourney } from '@/lib/useJourney';
import BlockView, { kindStyle } from './BlockView';
import MonthEditor from './MonthEditor';
import AutoTextarea from '@/components/admin/AutoTextarea';
import { inputCls } from '@/components/admin/Fields';

const photosIn = (m: JourneyMonth) =>
  m.blocks.reduce((a, b) => a + (b.type === 'gallery' ? b.images.length : b.type === 'activity' ? (b.images?.length || 0) : b.type === 'imagelink' ? 1 : 0), 0);
const kindsIn = (m: JourneyMonth) => Array.from(new Set(m.blocks.filter(b => b.type === 'activity').map(b => (b as { kind: ActivityKind }).kind)));

const MonthCard = ({ cfg, m, defaultOpen, onEdit, onDeleted }: { cfg: JourneyConfig; m: JourneyMonth & { legacyId?: string }; defaultOpen: boolean; onEdit: () => void; onDeleted: () => void }) => {
  const { isAdmin, passkey, raw, removeRaw } = useSite();
  const [open, setOpen] = useState(defaultOpen);
  const [busy, setBusy] = useState(false);
  const kinds = kindsIn(m);
  const photos = photosIn(m);
  const del = async () => {
    if (!confirm(`Delete ${m.period}? This cannot be undone.`)) return;
    setBusy(true);
    try {
      if (raw[monthKey(cfg, m.id)]) await removeRaw(monthKey(cfg, m.id));
      if (m.legacyId) await deleteCard(passkey, m.legacyId);
      onDeleted();
    } finally { setBusy(false); }
  };
  const [mon, yr] = [m.period.slice(0, 3), m.id.slice(2, 4)];
  return (
    <li className="relative pl-10 sm:pl-14">
      <span className="absolute left-0 top-5 flex h-8 w-8 flex-col items-center justify-center rounded-full border-2 border-background bg-primary text-[9px] font-bold uppercase leading-none text-primary-foreground shadow sm:left-1 sm:h-10 sm:w-10 sm:text-[10px]">
        {mon}<span className="text-[8px] opacity-80 sm:text-[9px]">’{yr}</span>
      </span>
      <article className="card-surface overflow-hidden">
        <div className="flex items-start gap-2 p-4 sm:p-5">
          <button onClick={() => setOpen(!open)} className="min-w-0 flex-1 text-left">
            <span className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {m.period}
              {photos > 0 && <span className="chip normal-case tracking-normal">{photos} photos</span>}
            </span>
            <span className="mt-1 block text-base font-semibold leading-snug sm:text-lg">{m.title || m.period}</span>
            {(!!m.focus?.filter(Boolean).length || kinds.length > 0) && (
              <span className="mt-2 flex flex-wrap gap-1.5">
                {kinds.map(k => <span key={k} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${kindStyle[k]?.cls}`}>{k}</span>)}
                {m.focus?.filter(Boolean).map(f => <span key={f} className="chip">{f}</span>)}
              </span>
            )}
          </button>
          <div className="flex shrink-0 items-center">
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
            {m.summary?.trim() && (
              <section className="rounded-xl border border-primary/15 bg-primary/[0.04] p-4 sm:p-5">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary"><NotebookText className="h-4 w-4" /> Month summary</p>
                <RichText text={m.summary} className="text-[15px] text-foreground/85" />
              </section>
            )}
            {m.blocks.map(b => <BlockView key={b.id} b={b} />)}
            {m.updatedAt && <p className="pt-2 text-right text-xs text-muted-foreground">Updated {new Date(m.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
          </div>
        )}
      </article>
    </li>
  );
};

const YearEditor = ({ cfg, year, existing, onClose }: { cfg: JourneyConfig; year: string; existing?: YearSummary; onClose: () => void }) => {
  const { saveRaw, removeRaw } = useSite();
  const [d, setD] = useState<YearSummary>(existing || { year, title: '', summary: '', highlights: [] });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try {
      const clean = { ...d, highlights: (d.highlights || []).filter(Boolean) };
      if (!clean.title && !clean.summary && !clean.highlights.length) await removeRaw(yearKey(cfg, year));
      else await saveRaw(yearKey(cfg, year), clean);
      onClose();
    } finally { setBusy(false); }
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-background p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div><p className="eyebrow">{cfg.title}</p><h2 className="text-lg font-semibold">{year} summary</h2></div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>
        <div className="space-y-3">
          <input className={inputCls} placeholder={`Title, e.g. "${year} in review"`} value={d.title || ''} onChange={e => setD({ ...d, title: e.target.value })} />
          <RichTextEditor minRows={4} placeholder="What this year was about" value={d.summary || ''} onChange={v => setD({ ...d, summary: v })} />
          <AutoTextarea className={inputCls} minRows={3} placeholder="Key achievements of the year, one per line" value={(d.highlights || []).join('\n')} onChange={e => setD({ ...d, highlights: e.target.value.split('\n') })} />
          <p className="text-xs text-muted-foreground">Leave everything empty and save to remove the summary.</p>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border border-border px-4 py-2 text-sm font-medium">Cancel</button>
          <button onClick={save} disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Save</button>
        </div>
      </div>
    </div>
  );
};

const JourneyPage = ({ cfg }: { cfg: JourneyConfig }) => {
  const { isAdmin, logout, setLoginOpen } = useSite();
  const { months, years, ready, reloadLegacy } = useJourney(cfg);
  const [editing, setEditing] = useState<JourneyMonth | 'new' | { initialId: string } | null>(null);
  const [yearEdit, setYearEdit] = useState<string | null>(null);
  const [filter, setFilter] = useState<ActivityKind | 'All'>('All');
  const [openYears, setOpenYears] = useState<Record<string, boolean>>({});
  const Icon = cfg.kind === 'phd' ? GraduationCap : FlaskConical;

  useEffect(() => { document.title = `${cfg.title} | R Balaji`; }, [cfg.title]);

  const counts = useMemo(() => {
    const c: Partial<Record<ActivityKind, number>> = {};
    months.forEach(m => m.blocks.forEach(b => { if (b.type === 'activity') c[b.kind] = (c[b.kind] || 0) + 1; }));
    return c;
  }, [months]);
  const stat = (k: ActivityKind[]) => k.reduce((a, x) => a + (counts[x] || 0), 0);
  const stats = cfg.kind === 'phd'
    ? [{ v: months.length, l: 'Months logged' }, { v: stat(['Publication']), l: 'Publications' }, { v: stat(['Conference', 'Seminar / Talk']), l: 'Conferences & talks' }, { v: stat(['Training', 'Workshop', 'Coursework']), l: 'Courses & trainings' }]
    : [{ v: months.length, l: 'Months logged' }, { v: months.reduce((a, m) => a + m.blocks.reduce((x, b) => x + (b.type === 'tasks' ? b.items.filter(t => t.text).length : 0), 0), 0), l: 'Tasks' },
       { v: months.reduce((a, m) => a + m.blocks.reduce((x, b) => x + (b.type === 'highlights' ? b.items.filter(Boolean).length : 0), 0), 0), l: 'Highlights' }, { v: months.reduce((a, m) => a + photosIn(m), 0), l: 'Photos' }];

  // Every month from the journey's start to today appears automatically. Visitors see this month as "in progress";
  // in admin mode every month without an entry gets a "Write" card.
  const nowId = currentMonthId();
  const shownYears = useMemo(() => {
    const written = new Set(months.map(m => m.id.slice(0, 7)));
    const missing = monthsSince(cfg.start, nowId).filter(id => !written.has(id) && (isAdmin || id === nowId));
    const yrs = Array.from(new Set([...years.map(y => y.year), ...missing.map(yearOf)])).sort((a, b) => b.localeCompare(a));
    return yrs.map(year => {
      const y = years.find(x => x.year === year);
      return { year, months: y?.months || [], summary: y?.summary, missing: missing.filter(id => yearOf(id) === year) };
    });
  }, [months, years, cfg.start, nowId, isAdmin]);

  const match = (m: JourneyMonth) => filter === 'All' || m.blocks.some(b => b.type === 'activity' && b.kind === filter);
  const isOpen = (y: string, i: number) => openYears[y] ?? i === 0;
  const latestId = months[0]?.id;

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <div className="container-page max-w-4xl pt-8 sm:pt-10">
        <Link to="/" className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
              <span className="chip-research">{cfg.badge}</span>
            </div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{cfg.title}</h1>
            <p className="mt-2 max-w-xl text-muted-foreground">{cfg.intro}</p>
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
          {stats.map(s => (
            <div key={s.l} className="card-surface px-4 py-3 text-center">
              <p className="font-serif text-2xl font-semibold text-primary">{s.v}</p>
              <p className="text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>

        {shownYears.length > 0 && (
          <div className="sticky top-16 z-20 -mx-4 mt-6 border-b border-border bg-muted/80 px-4 py-2.5 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-3">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              <CalendarRange className="h-4 w-4 shrink-0 text-muted-foreground" />
              {shownYears.map((y, i) => (
                <button key={y.year} onClick={() => { setOpenYears(o => ({ ...o, [y.year]: true })); setTimeout(() => document.getElementById(`year-${y.year}`)?.scrollIntoView({ behavior: 'smooth' }), 30); }}
                  className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${isOpen(y.year, i) ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground'}`}>
                  {y.year} <span className="font-normal opacity-70">· {y.months.length}</span>
                </button>
              ))}
              {Object.keys(counts).length > 0 && <span className="mx-1 h-5 w-px shrink-0 bg-border" />}
              {Object.keys(counts).length > 0 && (['All', ...ACTIVITY_KINDS.filter(k => counts[k])] as const).map(k => (
                <button key={k} onClick={() => setFilter(k)}
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${filter === k ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground'}`}>
                  {k}{k !== 'All' && <span className="ml-1 opacity-70">{counts[k]}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 space-y-12">
          {!ready ? (
            <div className="flex justify-center py-16"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
          ) : shownYears.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <Icon className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
              <p className="font-medium">{cfg.emptyText}</p>
              {isAdmin && <button onClick={() => setEditing('new')} className="btn-primary mt-5"><Plus className="h-4 w-4" /> Add first month</button>}
            </div>
          ) : shownYears.map((y, yi) => {
            const list = y.months.filter(match);
            const entries = [...list.map(m => ({ id: m.id, m })), ...(filter === 'All' ? y.missing.map(id => ({ id, m: null as JourneyMonth | null })) : [])]
              .sort((a, b) => b.id.localeCompare(a.id));
            const open = isOpen(y.year, yi);
            const photos = y.months.reduce((a, m) => a + photosIn(m), 0);
            return (
              <section key={y.year} id={`year-${y.year}`} className="scroll-mt-32">
                <div className="mb-5 flex items-end justify-between gap-3 border-b border-border pb-3">
                  <button onClick={() => setOpenYears(o => ({ ...o, [y.year]: !open }))} className="flex items-end gap-3 text-left">
                    <h2 className="font-serif text-4xl font-semibold leading-none tracking-tight sm:text-5xl">{y.year}</h2>
                    <span className="pb-1 text-sm text-muted-foreground">{y.months.length ? `${y.months.length} month${y.months.length === 1 ? '' : 's'}` : 'just started'}{photos ? ` · ${photos} photos` : ''}</span>
                    <ChevronDown className={`mb-1 h-5 w-5 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {isAdmin && (
                    <button onClick={() => setYearEdit(y.year)} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Pencil className="h-3.5 w-3.5" /> Year summary
                    </button>
                  )}
                </div>

                {y.summary && (y.summary.summary || y.summary.highlights?.length) && (
                  <div className="card-surface mb-6 border-[hsl(var(--research)/0.3)] bg-research-soft/40 p-5 sm:p-6">
                    <p className="eyebrow mb-1 text-research">Year in review</p>
                    {y.summary.title && <h3 className="font-serif text-xl font-semibold">{y.summary.title}</h3>}
                    {y.summary.summary && <RichText text={y.summary.summary} className="mt-2 text-foreground/85" />}
                    {!!y.summary.highlights?.filter(Boolean).length && (
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {y.summary.highlights.filter(Boolean).map((h, i) => <li key={i} className="flex gap-2 text-sm font-medium"><Star className="mt-0.5 h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />{h}</li>)}
                      </ul>
                    )}
                  </div>
                )}

                {open ? (
                  entries.length ? (
                    <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-border sm:before:left-6">
                      {entries.map(({ id, m }) => m ? (
                        <MonthCard key={id} cfg={cfg} m={m} defaultOpen={m.id === latestId} onEdit={() => setEditing(m)} onDeleted={reloadLegacy} />
                      ) : (
                        <li key={id} className="relative pl-10 sm:pl-14">
                          <span className="absolute left-0 top-4 flex h-8 w-8 flex-col items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background text-[9px] font-bold uppercase leading-none text-primary sm:left-1 sm:h-10 sm:w-10 sm:text-[10px]">
                            {monthLabel(id).slice(0, 3)}<span className="text-[8px] opacity-80 sm:text-[9px]">’{id.slice(2, 4)}</span>
                          </span>
                          <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border bg-card/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{monthLabel(id)}</p>
                              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Hourglass className="h-4 w-4" /> {id === nowId ? 'In progress: updates for this month are coming.' : 'Not written yet.'}
                              </p>
                            </div>
                            {isAdmin && (
                              <button onClick={() => setEditing({ initialId: id })} className="btn-primary shrink-0"><PenSquare className="h-4 w-4" /> Write {monthLabel(id).split(' ')[0]}</button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : <p className="text-sm text-muted-foreground">No months in {y.year} match this filter.</p>
                ) : (
                  <button onClick={() => setOpenYears(o => ({ ...o, [y.year]: true }))} className="btn-outline w-full">
                    Show {y.year} ({y.months.length} month{y.months.length === 1 ? '' : 's'}) <ChevronDown className="h-4 w-4" />
                  </button>
                )}
              </section>
            );
          })}
        </div>
      </div>
      {editing && (
        <MonthEditor cfg={cfg} existing={editing === 'new' || 'initialId' in editing ? undefined : editing}
          initialId={editing !== 'new' && 'initialId' in editing ? editing.initialId : undefined}
          takenIds={months.map(m => m.id)} onClose={() => setEditing(null)} />
      )}
      {yearEdit && <YearEditor cfg={cfg} year={yearEdit} existing={shownYears.find(y => y.year === yearEdit)?.summary} onClose={() => setYearEdit(null)} />}
    </div>
  );
};

export default JourneyPage;
