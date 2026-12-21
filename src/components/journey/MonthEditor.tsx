import { useEffect, useState } from 'react';
import { X, Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, Loader2, Heading, AlignLeft, Lightbulb, ListChecks, Star, CalendarCheck,
  Images, ImageIcon, FileText, Link2 } from 'lucide-react';
import AutoTextarea from '@/components/admin/AutoTextarea';
import { FieldInput, inputCls, UploadButton } from '@/components/admin/Fields';
import { RichTextEditor } from './RichText';
import { useSite } from '@/lib/content';
import { ACTIVITY_KINDS, BLOCK_LABELS, DOC_KINDS, emptyBlock, monthKey, monthLabel, normaliseId, type Block, type BlockType, type JourneyMonth, type JourneyConfig } from '@/lib/journey';
import { media } from '@/lib/media';

const ICONS: Record<BlockType, typeof Heading> = {
  heading: Heading, text: AlignLeft, note: Lightbulb, tasks: ListChecks, highlights: Star, activity: CalendarCheck,
  gallery: Images, imagelink: ImageIcon, docs: FileText, links: Link2,
};
const label = 'text-xs font-semibold uppercase tracking-wide text-muted-foreground';

const BlockEditor = ({ b, set, folder: FOLDER }: { b: Block; set: (b: Block) => void; folder: string }) => {
  const up = (patch: Partial<Block>) => set({ ...b, ...patch } as Block);
  switch (b.type) {
    case 'heading':
      return <input className={inputCls} placeholder="Heading" value={b.text} onChange={e => up({ text: e.target.value })} />;
    case 'text': case 'note':
      return <RichTextEditor value={b.text} onChange={v => up({ text: v })} placeholder="Write here. Use the toolbar for bold, bullet points and links." />;
    case 'highlights':
      return <AutoTextarea className={inputCls} minRows={3} placeholder="One highlight per line" value={b.items.join('\n')} onChange={e => up({ items: e.target.value.split('\n') })} />;
    case 'tasks':
      return (
        <div className="space-y-3">
          <input className={inputCls} placeholder="Title (optional)" value={b.title || ''} onChange={e => up({ title: e.target.value })} />
          {b.items.map((t, i) => (
            <div key={i} className="space-y-2 rounded-lg border border-border p-3">
              <div className="flex items-start gap-2">
                <input type="checkbox" title="Done" className="mt-3 h-4 w-4" checked={!!t.done}
                  onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, done: e.target.checked } : x) })} />
                <AutoTextarea className={inputCls} placeholder="Task" value={t.text} onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, text: e.target.value } : x) })} />
                <button type="button" className="p-2 text-red-600" onClick={() => up({ items: b.items.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4" /></button>
              </div>
              <AutoTextarea className={`${inputCls} ml-6 w-[calc(100%-1.5rem)] text-xs`} placeholder="Subtasks, one per line" value={(t.sub || []).join('\n')}
                onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, sub: e.target.value.split('\n') } : x) })} />
            </div>
          ))}
          <button type="button" className="text-xs font-semibold text-primary" onClick={() => up({ items: [...b.items, { text: '', sub: [] }] })}>+ Add task</button>
        </div>
      );
    case 'activity':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1"><p className={label}>Type</p>
            <select className={inputCls} value={b.kind} onChange={e => up({ kind: e.target.value as never })}>
              {ACTIVITY_KINDS.map(k => <option key={k}>{k}</option>)}
            </select></div>
          <div className="space-y-1"><p className={label}>Date</p><input className={inputCls} value={b.date || ''} onChange={e => up({ date: e.target.value })} placeholder="e.g. 12–14 Jan 2027" /></div>
          <div className="space-y-1 sm:col-span-2"><p className={label}>Title</p><input className={inputCls} value={b.title} onChange={e => up({ title: e.target.value })} /></div>
          <div className="space-y-1"><p className={label}>Place / venue</p><input className={inputCls} value={b.place || ''} onChange={e => up({ place: e.target.value })} /></div>
          <div className="space-y-1"><p className={label}>Link</p><input className={inputCls} value={b.link || ''} onChange={e => up({ link: e.target.value })} placeholder="https://" /></div>
          <div className="space-y-1 sm:col-span-2"><p className={label}>Description</p><RichTextEditor minRows={3} value={b.description || ''} onChange={v => up({ description: v })} /></div>
          <div className="space-y-1 sm:col-span-2"><p className={label}>Photos</p>
            <FieldInput field={{ key: 'images', label: '', type: 'images' }} folder={FOLDER} value={b.images} onChange={v => up({ images: v })} /></div>
        </div>
      );
    case 'gallery':
      return (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input className={inputCls} placeholder="Title (optional)" value={b.title || ''} onChange={e => up({ title: e.target.value })} />
            <select className={inputCls} value={b.layout || 'mosaic'} onChange={e => up({ layout: e.target.value as never })}>
              <option value="mosaic">Layout: one large + two small</option>
              <option value="grid">Layout: even grid</option>
              <option value="masonry">Layout: masonry with captions</option>
            </select>
          </div>
          <FieldInput field={{ key: 'images', label: '', type: 'images' }} folder={FOLDER} value={b.images} onChange={v => up({ images: v })} />
        </div>
      );
    case 'imagelink':
      return (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input className={inputCls} placeholder="Image: S3 key, URL or Drive link" value={b.src} onChange={e => up({ src: e.target.value })} />
            <UploadButton folder={FOLDER} accept="image/*" onDone={url => up({ src: url })} />
          </div>
          {b.src && <img src={media(b.src)} alt="" className="h-20 rounded-md border border-border object-cover" />}
          <input className={inputCls} placeholder="Caption" value={b.caption || ''} onChange={e => up({ caption: e.target.value })} />
          <input className={inputCls} placeholder="Opens this link (leave empty to open the image)" value={b.url || ''} onChange={e => up({ url: e.target.value })} />
        </div>
      );
    case 'docs':
      return (
        <div className="space-y-3">
          <input className={inputCls} placeholder="Title (optional)" value={b.title || ''} onChange={e => up({ title: e.target.value })} />
          {b.items.map((d, i) => (
            <div key={i} className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-[1fr_1.4fr_110px_auto]">
              <input className={inputCls} placeholder="Name" value={d.label} onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, label: e.target.value } : x) })} />
              <input className={inputCls} placeholder="URL or S3 key" value={d.url} onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, url: e.target.value } : x) })} />
              <select className={inputCls} value={d.kind || 'PDF'} onChange={e => up({ items: b.items.map((x, j) => j === i ? { ...x, kind: e.target.value } : x) })}>
                {DOC_KINDS.map(k => <option key={k}>{k}</option>)}
              </select>
              <button type="button" className="justify-self-end p-2 text-red-600" onClick={() => up({ items: b.items.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <UploadButton folder={FOLDER} accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.csv,image/*,application/pdf" label="Upload document"
              onDone={url => up({ items: [...b.items, { label: decodeURIComponent(url.split('/').pop() || 'Document').replace(/^\d{6}-[a-f0-9]{8}-/, ''), url, kind: /\.pdf$/i.test(url) ? 'PDF' : 'Doc' }] })} />
            <button type="button" className="text-xs font-semibold text-primary" onClick={() => up({ items: [...b.items, { label: '', url: '', kind: 'Link' }] })}>+ Add by link</button>
          </div>
          <p className="text-xs text-muted-foreground">Uploads accept PDFs and images. For Word, PowerPoint or Excel files, share them from OneDrive or Google Drive and add the link.</p>
        </div>
      );
    case 'links':
      return (
        <div className="space-y-3">
          <input className={inputCls} placeholder="Title (optional)" value={b.title || ''} onChange={e => up({ title: e.target.value })} />
          <FieldInput field={{ key: 'items', label: '', type: 'links' }} folder={FOLDER} value={b.items} onChange={v => up({ items: v })} />
        </div>
      );
  }
};

const MonthEditor = ({ cfg, existing, initialId, takenIds, onClose }: { cfg: JourneyConfig; existing?: JourneyMonth; initialId?: string; takenIds: string[]; onClose: () => void }) => {
  const { saveRaw } = useSite();
  const now = new Date();
  const [m, setM] = useState<JourneyMonth>(existing ? structuredClone(existing) : {
    id: initialId || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`, period: initialId ? monthLabel(initialId) : '', title: '', summary: '', focus: [], blocks: [emptyBlock('text')],
  });
  const [open, setOpen] = useState<string | null>(m.blocks[0]?.id ?? null);
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);

  const setBlock = (i: number, b: Block) => setM({ ...m, blocks: m.blocks.map((x, j) => j === i ? b : x) });
  const moveBlock = (i: number, d: number) => { const a = [...m.blocks]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; setM({ ...m, blocks: a }); };
  const addBlock = (t: BlockType) => { const b = emptyBlock(t); setM({ ...m, blocks: [...m.blocks, b] }); setOpen(b.id); setAdding(false); };

  const save = async () => {
    const id = normaliseId(m.id);
    if (!/^\d{4}-\d{2}(-[a-z0-9]+)?$/.test(id)) { setErr('Month ID must look like 2027-01 (add -b for a second entry in the same month)'); return; }
    if (!existing && takenIds.includes(id)) { setErr('That month already exists. Edit it instead.'); return; }
    setBusy(true); setErr('');
    try {
      const { legacy: _l, legacyId: _li, ...rest } = m as JourneyMonth & { legacy?: boolean; legacyId?: string };
      await saveRaw(monthKey(cfg, id), { ...rest, id, period: m.period || monthLabel(id), focus: (m.focus || []).filter(Boolean), updatedAt: new Date().toISOString() });
      onClose();
    } catch (e) { setErr((e as Error).message || 'Could not save'); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-stretch justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="flex h-full w-full max-w-5xl flex-col bg-background shadow-2xl sm:h-[94vh] sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
          <div><p className="eyebrow">{cfg.title}</p><h2 className="text-lg font-semibold">{existing ? `Edit ${existing.period}` : initialId ? `Write ${monthLabel(initialId)}` : 'New month'}</h2></div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-muted" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1"><p className={label}>Month ID *</p>
              <input className={inputCls} value={m.id} disabled={!!existing} onChange={e => setM({ ...m, id: e.target.value })} placeholder="2027-01" /></div>
            <div className="space-y-1"><p className={label}>Period label</p>
              <input className={inputCls} value={m.period} onChange={e => setM({ ...m, period: e.target.value })} placeholder={monthLabel(m.id)} /></div>
            <div className="space-y-1 sm:col-span-2"><p className={label}>Title</p>
              <input className={inputCls} value={m.title} onChange={e => setM({ ...m, title: e.target.value })} placeholder="What this month was about" /></div>
            <div className="space-y-1 sm:col-span-2"><p className={label}>Month summary</p>
              <RichTextEditor minRows={6} value={m.summary} onChange={v => setM({ ...m, summary: v })} placeholder="What you did this month. Use bullet points and bold for the key parts." /></div>
            <div className="space-y-1 sm:col-span-2"><p className={label}>Focus tags <span className="font-normal normal-case">· comma separated</span></p>
              <input className={inputCls} value={(m.focus || []).join(', ')} onChange={e => setM({ ...m, focus: e.target.value.split(',').map(s => s.trim()) })} placeholder="Coursework, Remote sensing, Paper writing" /></div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Content blocks ({m.blocks.length})</p>
            <div className="space-y-2">
              {m.blocks.map((b, i) => {
                const Icon = ICONS[b.type];
                const title = 'title' in b && b.title ? b.title : 'text' in b && b.text ? b.text.slice(0, 60) : '';
                return (
                  <div key={b.id} className="rounded-xl border border-border">
                    <div className="flex items-center gap-2 px-3 py-2">
                      <button className="flex min-w-0 flex-1 items-center gap-2 text-left" onClick={() => setOpen(open === b.id ? null : b.id)}>
                        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === b.id ? 'rotate-180' : ''}`} />
                        <Icon className="h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm font-medium">{BLOCK_LABELS[b.type].label}{b.type === 'activity' ? ` · ${b.kind}` : ''}</span>
                        {title && <span className="truncate text-sm text-muted-foreground">— {title}</span>}
                      </button>
                      <button className="p-1 hover:text-primary" onClick={() => moveBlock(i, -1)} title="Move up"><ArrowUp className="h-4 w-4" /></button>
                      <button className="p-1 hover:text-primary" onClick={() => moveBlock(i, 1)} title="Move down"><ArrowDown className="h-4 w-4" /></button>
                      <button className="p-1 text-red-600" onClick={() => { if (confirm('Delete this block?')) setM({ ...m, blocks: m.blocks.filter(x => x.id !== b.id) }); }} title="Delete"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    {open === b.id && <div className="border-t border-border p-3"><BlockEditor b={b} set={nb => setBlock(i, nb)} folder={cfg.folder} /></div>}
                  </div>
                );
              })}
            </div>
            {adding ? (
              <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-dashed border-primary/40 p-3 sm:grid-cols-3">
                {(Object.keys(BLOCK_LABELS) as BlockType[]).map(t => {
                  const Icon = ICONS[t];
                  return (
                    <button key={t} onClick={() => addBlock(t)} className="flex items-start gap-2 rounded-lg p-2 text-left hover:bg-muted">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span><span className="block text-sm font-medium">{BLOCK_LABELS[t].label}</span><span className="block text-xs text-muted-foreground">{BLOCK_LABELS[t].help}</span></span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <button onClick={() => setAdding(true)} className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-primary/50 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5">
                <Plus className="h-4 w-4" /> Add block
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border px-4 py-3 sm:px-6">
          {err && <span className="mr-auto text-xs text-destructive">{err}</span>}
          <button onClick={onClose} className="rounded-lg border border-border px-4 py-2 text-sm font-medium">Cancel</button>
          <button onClick={save} disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save month
          </button>
        </div>
      </div>
    </div>
  );
};

export default MonthEditor;
