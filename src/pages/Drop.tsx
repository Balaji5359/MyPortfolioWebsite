import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Lock, Inbox, Send, Paperclip, FolderUp, X, Loader2, Copy, Check, Download, Trash2, Pencil, Pin, PinOff, RefreshCw,
  Link2, FileText, Image as ImageIcon, File as FileIcon, Search, ExternalLink, Smartphone, CheckSquare, Square,
} from 'lucide-react';
import { useSite } from '@/lib/content';
import AutoTextarea from '@/components/admin/AutoTextarea';
import { Lightbox } from '@/components/site/Gallery';
import { addDrop, deleteDrops, deviceName, formatSize, listDrops, updateDrop, uploadDropFile, type DropFile, type DropItem } from '@/lib/dropApi';

const URL_ONLY = /^https?:\/\/\S+$/i;
const isImage = (f: DropFile) => f.type.startsWith('image/');
const when = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};
const ago = (iso: string) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};

const CopyBtn = ({ text, label = 'Copy' }: { text: string; label?: string }) => {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={async () => { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500); }}
      className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium hover:bg-muted">
      {ok ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />} {ok ? 'Copied' : label}
    </button>
  );
};

type Pending = { file: File; pct: number; error?: string };

const Composer = ({ onAdded }: { onAdded: (i: DropItem) => void }) => {
  const { passkey } = useSite();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [files, setFiles] = useState<Pending[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [drag, setDrag] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const dirRef = useRef<HTMLInputElement>(null);

  useEffect(() => { dirRef.current?.setAttribute('webkitdirectory', ''); }, []);
  const add = (list: FileList | File[] | null) => { if (list?.length) setFiles(f => [...f, ...Array.from(list).map(file => ({ file, pct: 0 }))]); };

  // Paste files or screenshots straight into the page.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => { const fl = e.clipboardData?.files; if (fl?.length) { e.preventDefault(); add(fl); } };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, []);

  const send = async () => {
    const t = text.trim();
    if (!t && !files.length) return;
    setBusy(true); setErr('');
    try {
      const uploaded: DropFile[] = [];
      for (let i = 0; i < files.length; i++) {
        uploaded.push(await uploadDropFile(passkey, files[i].file, pct => setFiles(f => f.map((x, j) => j === i ? { ...x, pct } : x))));
      }
      const isLink = URL_ONLY.test(t);
      const kind = uploaded.length ? (t ? 'mixed' : 'file') : isLink ? 'link' : 'text';
      const res = await addDrop(passkey, { kind, title: title.trim(), text: isLink ? '' : t, url: isLink ? t : '', files: uploaded, device: deviceName() });
      onAdded(res.item);
      setTitle(''); setText(''); setFiles([]);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };

  const total = files.reduce((a, f) => a + f.file.size, 0);
  return (
    <div className={`card-surface p-4 transition-colors sm:p-5 ${drag ? 'ring-2 ring-primary' : ''}`}
      onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}>
      <input className="mb-3 w-full bg-transparent text-base font-semibold placeholder:text-muted-foreground/70 focus:outline-none" placeholder="Title (optional)"
        value={title} onChange={e => setTitle(e.target.value)} />
      <AutoTextarea minRows={4} value={text} onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) send(); }}
        placeholder="Paste a link, text, prompt or notes… You can also drop or paste files and screenshots anywhere here."
        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />

      {files.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {files.map((p, i) => (
            <li key={i} className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-sm">
              <FileIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{(p.file as File & { webkitRelativePath?: string }).webkitRelativePath || p.file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{formatSize(p.file.size)}</span>
              {busy ? <span className="w-10 shrink-0 text-right text-xs font-semibold text-primary">{p.pct}%</span>
                : <button onClick={() => setFiles(f => f.filter((_, j) => j !== i))} className="shrink-0 text-muted-foreground hover:text-red-600"><X className="h-4 w-4" /></button>}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={() => fileRef.current?.click()} className="btn-outline px-3 py-2"><Paperclip className="h-4 w-4" /> Files</button>
        <button onClick={() => dirRef.current?.click()} className="btn-outline hidden px-3 py-2 sm:inline-flex"><FolderUp className="h-4 w-4" /> Folder</button>
        <input ref={fileRef} type="file" multiple className="hidden" onChange={e => { add(e.target.files); e.target.value = ''; }} />
        <input ref={dirRef} type="file" multiple className="hidden" onChange={e => { add(e.target.files); e.target.value = ''; }} />
        {files.length > 0 && <span className="text-xs text-muted-foreground">{files.length} file{files.length > 1 ? 's' : ''} · {formatSize(total)}</span>}
        <span className="ml-auto" />
        {err && <span className="text-xs text-destructive">{err}</span>}
        <button onClick={send} disabled={busy || (!text.trim() && !files.length)} className="btn-primary px-5 py-2 disabled:opacity-50">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {busy ? 'Sending…' : 'Drop it'}
        </button>
      </div>
    </div>
  );
};

const DropCard = ({ it, selected, onSelect, onChange, onDelete }: {
  it: DropItem; selected: boolean; onSelect: () => void; onChange: (i: DropItem) => void; onDelete: () => void;
}) => {
  const { passkey } = useSite();
  const [editing, setEditing] = useState(false);
  const [d, setD] = useState({ title: it.title, text: it.text, url: it.url });
  const [busy, setBusy] = useState(false);
  const [expand, setExpand] = useState(false);
  const [view, setView] = useState<number | null>(null);
  const imgs = it.files.filter(isImage);
  const others = it.files.filter(f => !isImage(f));
  const size = it.files.reduce((a, f) => a + (f.size || 0), 0);
  const KindIcon = it.url ? Link2 : imgs.length && !others.length && !it.text ? ImageIcon : it.files.length ? FileIcon : FileText;
  const heading = it.title || (it.url ? it.url.replace(/^https?:\/\//, '').slice(0, 60) : it.text.split('\n')[0].slice(0, 80)) || it.files[0]?.name || 'Untitled';

  const save = async () => {
    setBusy(true);
    try { const r = await updateDrop(passkey, it.id, d); onChange(r.item); setEditing(false); } finally { setBusy(false); }
  };
  const pin = async () => { const r = await updateDrop(passkey, it.id, { pinned: !it.pinned }); onChange(r.item); };
  const downloadAll = () => it.files.forEach((f, i) => setTimeout(() => { const a = document.createElement('a'); a.href = f.downloadUrl!; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }, i * 400));

  return (
    <article className={`card-surface overflow-hidden ${it.pinned ? 'border-primary/40' : ''} ${selected ? 'ring-2 ring-primary/50' : ''}`}>
      <header className="flex items-start gap-3 p-4 pb-3">
        <button onClick={onSelect} className="mt-0.5 shrink-0 text-muted-foreground hover:text-primary" aria-label="Select">
          {selected ? <CheckSquare className="h-5 w-5 text-primary" /> : <Square className="h-5 w-5" />}
        </button>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><KindIcon className="h-[18px] w-[18px]" /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{heading}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
            <span title={when(it.createdAt)}>{when(it.createdAt)} · {ago(it.createdAt)}</span>
            {it.device && <span className="inline-flex items-center gap-1"><Smartphone className="h-3 w-3" />{it.device}</span>}
            {it.files.length > 0 && <span>{it.files.length} file{it.files.length > 1 ? 's' : ''} · {formatSize(size)}</span>}
            {it.updatedAt !== it.createdAt && <span>edited</span>}
          </p>
        </div>
        <div className="flex shrink-0 items-center">
          <button onClick={pin} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" title={it.pinned ? 'Unpin' : 'Pin to top'}>{it.pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}</button>
          <button onClick={() => { setD({ title: it.title, text: it.text, url: it.url }); setEditing(!editing); }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" title="Edit"><Pencil className="h-4 w-4" /></button>
          <button onClick={onDelete} className="rounded-md p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" title="Delete"><Trash2 className="h-4 w-4" /></button>
        </div>
      </header>

      <div className="space-y-3 px-4 pb-4">
        {editing ? (
          <div className="space-y-2">
            <input className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" placeholder="Title" value={d.title} onChange={e => setD({ ...d, title: e.target.value })} />
            <input className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" placeholder="Link" value={d.url} onChange={e => setD({ ...d, url: e.target.value })} />
            <AutoTextarea minRows={3} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" placeholder="Text" value={d.text} onChange={e => setD({ ...d, text: e.target.value })} />
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditing(false)} className="btn-outline px-3 py-1.5">Cancel</button>
              <button onClick={save} disabled={busy} className="btn-primary px-4 py-1.5">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Save</button>
            </div>
          </div>
        ) : (
          <>
            {it.url && (
              <div className="flex flex-col gap-2 rounded-xl bg-muted/50 p-3 sm:flex-row sm:items-center">
                <a href={it.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 break-all text-sm font-medium text-primary hover:underline">{it.url}</a>
                <div className="flex shrink-0 gap-1.5">
                  <CopyBtn text={it.url} />
                  <a href={it.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium hover:bg-muted"><ExternalLink className="h-3.5 w-3.5" /> Open</a>
                </div>
              </div>
            )}
            {it.text && (
              <div className="rounded-xl bg-muted/50 p-3">
                <pre className={`whitespace-pre-wrap break-words font-sans text-sm leading-relaxed ${!expand ? 'line-clamp-[8]' : ''}`}>{it.text}</pre>
                <div className="mt-2 flex items-center gap-2">
                  <CopyBtn text={it.text} label="Copy text" />
                  {it.text.split('\n').length > 8 || it.text.length > 600 ? (
                    <button onClick={() => setExpand(!expand)} className="text-xs font-semibold text-primary">{expand ? 'Show less' : 'Show all'}</button>
                  ) : null}
                </div>
              </div>
            )}
          </>
        )}

        {imgs.length > 0 && (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {imgs.map((f, i) => (
              <div key={f.key} className="group relative overflow-hidden rounded-lg bg-muted">
                <button onClick={() => setView(i)} className="block aspect-square w-full"><img src={f.viewUrl} alt={f.name} loading="lazy" className="h-full w-full object-cover" /></button>
                <a href={f.downloadUrl} download={f.name} className="absolute bottom-1 right-1 rounded-md bg-black/60 p-1.5 text-white opacity-90 hover:opacity-100" title={`Download ${f.name}`}><Download className="h-3.5 w-3.5" /></a>
              </div>
            ))}
          </div>
        )}
        {others.length > 0 && (
          <ul className="divide-y divide-border rounded-xl border border-border">
            {others.map(f => (
              <li key={f.key} className="flex items-center gap-3 px-3 py-2.5">
                <FileIcon className="h-5 w-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{f.path || f.name}</p>
                  <p className="text-xs text-muted-foreground">{formatSize(f.size)}{f.type ? ` · ${f.type}` : ''}</p>
                </div>
                <a href={f.viewUrl} target="_blank" rel="noopener noreferrer" className="hidden rounded-md border border-border px-2 py-1 text-xs font-medium hover:bg-muted sm:inline-flex">Open</a>
                <a href={f.downloadUrl} download={f.name} className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-semibold text-primary-foreground"><Download className="h-3.5 w-3.5" /><span className="hidden sm:inline">Download</span></a>
              </li>
            ))}
          </ul>
        )}
        {it.files.length > 1 && <button onClick={downloadAll} className="link-arrow"><Download className="h-4 w-4" /> Download all {it.files.length} files</button>}
      </div>
      {view !== null && <Lightbox images={imgs.map(f => ({ src: f.viewUrl!, caption: f.name }))} index={view} onClose={() => setView(null)} />}
    </article>
  );
};

const FILTERS = ['All', 'Text', 'Links', 'Images', 'Files'] as const;

const Drop = () => {
  const { isAdmin, passkey, setLoginOpen } = useSite();
  const [items, setItems] = useState<DropItem[] | null>(null);
  const [err, setErr] = useState('');
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<typeof FILTERS[number]>('All');
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

  useEffect(() => { document.title = 'Drop | R Balaji'; }, []);
  const load = useCallback(async () => {
    if (!passkey) return;
    try { setErr(''); setItems((await listDrops(passkey)).items); } catch (e) { setErr((e as Error).message); setItems([]); }
  }, [passkey]);
  useEffect(() => { load(); }, [load]);
  // Pick up items sent from another device when you come back to this tab.
  useEffect(() => { const f = () => { if (document.visibilityState === 'visible') load(); }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, [load]);

  const shown = useMemo(() => (items || []).filter(it => {
    const hay = `${it.title} ${it.text} ${it.url} ${it.files.map(f => f.name).join(' ')}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (filter === 'Text') return !!it.text;
    if (filter === 'Links') return !!it.url;
    if (filter === 'Images') return it.files.some(isImage);
    if (filter === 'Files') return it.files.some(f => !isImage(f));
    return true;
  }), [items, q, filter]);

  const remove = async (ids: string[]) => {
    if (!ids.length || !confirm(`Delete ${ids.length === 1 ? 'this item' : `${ids.length} items`} and their files permanently?`)) return;
    setDeleting(true);
    try { await deleteDrops(passkey, ids); setItems(list => (list || []).filter(i => !ids.includes(i.id))); setSel(new Set()); }
    catch (e) { setErr((e as Error).message); } finally { setDeleting(false); }
  };

  if (!isAdmin) return (
    <div className="container-page flex min-h-[70vh] max-w-md flex-col items-center justify-center py-16 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Lock className="h-7 w-7" /></span>
      <h1 className="font-serif text-3xl font-semibold">Drop</h1>
      <p className="mt-2 text-muted-foreground">A private space for moving files, links and notes between my devices. Only the owner can open it.</p>
      <button onClick={() => setLoginOpen(true)} className="btn-primary mt-6 px-6 py-3"><Lock className="h-4 w-4" /> Unlock</button>
      <Link to="/" className="mt-4 text-sm text-muted-foreground hover:text-primary">Back to portfolio</Link>
    </div>
  );

  const totalSize = (items || []).reduce((a, i) => a + i.files.reduce((x, f) => x + (f.size || 0), 0), 0);
  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <div className="container-page max-w-3xl pt-8">
        <Link to="/" className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 font-serif text-3xl font-semibold"><Inbox className="h-7 w-7 text-primary" /> Drop</h1>
            <p className="mt-1 text-sm text-muted-foreground">Private · files are stored privately and links to them expire after an hour.</p>
          </div>
          <button onClick={load} className="btn-outline px-3" title="Refresh"><RefreshCw className="h-4 w-4" /></button>
        </div>

        <Composer onAdded={i => setItems(list => [i, ...(list || [])])} />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search drops" className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium ${filter === f ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-muted'}`}>{f}</button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span>{items ? `${items.length} item${items.length === 1 ? '' : 's'} · ${formatSize(totalSize)}` : 'Loading…'}</span>
          {shown.length > 0 && (
            <button onClick={() => setSel(sel.size === shown.length ? new Set() : new Set(shown.map(i => i.id)))} className="font-semibold text-primary">
              {sel.size === shown.length ? 'Clear selection' : 'Select all'}
            </button>
          )}
          {sel.size > 0 && (
            <button onClick={() => remove(Array.from(sel))} disabled={deleting} className="inline-flex items-center gap-1 font-semibold text-red-600">
              {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />} Delete {sel.size} selected
            </button>
          )}
          {err && <span className="text-destructive">{err}</span>}
        </div>

        <div className="mt-4 space-y-3">
          {items === null ? (
            <div className="flex justify-center py-12"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
          ) : shown.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
              {items.length ? 'Nothing matches.' : 'Nothing here yet. Drop a link, some text or files above.'}
            </div>
          ) : shown.map(it => (
            <DropCard key={it.id} it={it} selected={sel.has(it.id)}
              onSelect={() => setSel(s => { const n = new Set(s); n.has(it.id) ? n.delete(it.id) : n.add(it.id); return n; })}
              onChange={n => setItems(list => (list || []).map(x => x.id === n.id ? n : x))}
              onDelete={() => remove([it.id])} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Drop;
