import { useState } from 'react';
import { Plus, Trash2, Upload, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import AutoTextarea from '@/components/admin/AutoTextarea';
import type { Field } from '@/lib/schema';
import type { Media } from '@/data/types';
import { media } from '@/lib/media';
import { useSite } from '@/lib/content';

export const inputCls =
  'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40';
const smallBtn = 'inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium hover:bg-muted';

const move = <T,>(arr: T[], i: number, d: number) => {
  const j = i + d; if (j < 0 || j >= arr.length) return arr;
  const a = [...arr]; [a[i], a[j]] = [a[j], a[i]]; return a;
};

export const UploadButton = ({ folder, accept, onDone, label = 'Upload' }: { folder: string; accept: string; onDone: (url: string) => void; label?: string }) => {
  const { upload } = useSite();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  return (
    <span className="inline-flex items-center gap-2">
      <label className={`${smallBtn} cursor-pointer border-primary/40 text-primary`}>
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />} {busy ? 'Uploading…' : label}
        <input type="file" accept={accept} className="hidden" disabled={busy}
          onChange={async e => {
            const f = e.target.files?.[0]; e.target.value = '';
            if (!f) return;
            setBusy(true); setErr('');
            try { onDone(await upload(f, folder)); } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
          }} />
      </label>
      {err && <span className="text-xs text-destructive">{err}</span>}
    </span>
  );
};

export const FieldInput = ({ field, value, onChange, folder }: { field: Field; value: any; onChange: (v: any) => void; folder: string }) => {
  switch (field.type) {
    case 'text':
      return <input className={inputCls} value={value ?? ''} onChange={e => onChange(e.target.value)} />;
    case 'textarea':
      return <AutoTextarea className={inputCls} minRows={3} value={value ?? ''} onChange={e => onChange(e.target.value)} />;
    case 'list':
      return <AutoTextarea className={inputCls} minRows={3} value={(value || []).join('\n')}
        onChange={e => onChange(e.target.value.split('\n').map((s: string) => s.trimStart()).filter((s: string, i: number, a: string[]) => s || i < a.length - 1))} />;
    case 'tags':
      return <input className={inputCls} value={(value || []).join(', ')}
        onChange={e => onChange(e.target.value.split(',').map(s => s.trim()).filter((s, i, a) => s || i === a.length - 1))} />;
    case 'checkbox':
      return <input type="checkbox" className="h-4 w-4 accent-[hsl(var(--primary))]" checked={!!value} onChange={e => onChange(e.target.checked)} />;
    case 'select':
      return (
        <select className={inputCls} value={value ?? ''} onChange={e => onChange(e.target.value)}>
          <option value="">—</option>
          {field.options!.map(o => <option key={o} value={o}>{field.labels?.[o] ?? o}</option>)}
        </select>
      );
    case 'image':
    case 'video':
      return (
        <div className="space-y-2">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input className={inputCls} placeholder="S3 key, image URL or Google Drive link" value={value ?? ''} onChange={e => onChange(e.target.value)} />
            <UploadButton folder={folder} accept={field.type === 'image' ? 'image/*' : 'video/*'} onDone={onChange} />
          </div>
          {value && field.type === 'image' && <img src={media(value)} alt="" className="h-20 w-auto rounded-md border border-border object-contain bg-muted" />}
        </div>
      );
    case 'images': {
      const imgs: Media[] = value || [];
      const set = (a: Media[]) => onChange(a);
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {imgs.map((im, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-border">
                <div className="relative aspect-video bg-muted">
                  <img src={media(im.src)} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute right-1 top-1 flex gap-1">
                    <button type="button" className="rounded bg-white/90 p-1" onClick={() => set(move(imgs, i, -1))}><ArrowUp className="h-3 w-3" /></button>
                    <button type="button" className="rounded bg-white/90 p-1" onClick={() => set(move(imgs, i, 1))}><ArrowDown className="h-3 w-3" /></button>
                    <button type="button" className="rounded bg-white/90 p-1" onClick={() => set(imgs.filter((_, j) => j !== i))}><Trash2 className="h-3 w-3 text-red-600" /></button>
                  </div>
                </div>
                <input className="w-full bg-transparent px-2 py-1 text-xs focus:outline-none" placeholder="Caption" value={im.caption || ''}
                  onChange={e => set(imgs.map((x, j) => j === i ? { ...x, caption: e.target.value } : x))} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <UploadButton folder={folder} accept="image/*" label="Upload photo" onDone={url => set([...imgs, { src: url, caption: '' }])} />
            <button type="button" className={smallBtn} onClick={() => { const u = prompt('Image URL, S3 key or Google Drive link'); if (u) set([...imgs, { src: u.trim(), caption: '' }]); }}>
              <Plus className="h-3.5 w-3.5" /> Add by link
            </button>
          </div>
        </div>
      );
    }
    case 'links':
    case 'pairs': {
      const [a, b] = field.pair || ['label', 'url'];
      const rows: Record<string, string>[] = value || [];
      return (
        <div className="space-y-2">
          {rows.map((r, i) => (
            <div key={i} className="flex gap-2">
              <input className={`${inputCls} sm:w-1/3`} placeholder={a} value={r[a] || ''} onChange={e => onChange(rows.map((x, j) => j === i ? { ...x, [a]: e.target.value } : x))} />
              <input className={inputCls} placeholder={b} value={r[b] || ''} onChange={e => onChange(rows.map((x, j) => j === i ? { ...x, [b]: e.target.value } : x))} />
              <button type="button" className="px-1 text-red-600" onClick={() => onChange(rows.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <button type="button" className={smallBtn} onClick={() => onChange([...rows, { [a]: '', [b]: '' }])}><Plus className="h-3.5 w-3.5" /> Add</button>
        </div>
      );
    }
  }
};
