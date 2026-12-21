import { useEffect, useState } from 'react';
import { X, Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, Copy, RotateCcw, Loader2, EyeOff } from 'lucide-react';
import { useSite } from '@/lib/content';
import { itemFields, profileFields, sectionLabels, uploadFolder, Field } from '@/lib/schema';
import { FieldInput, inputCls } from './Fields';
import AutoTextarea from '@/components/admin/AutoTextarea';
import type { Item, ListSection, Profile } from '@/data/types';

const Row = ({ field, children }: { field: Field; children: React.ReactNode }) => (
  <div className={field.type === 'checkbox' ? 'flex items-center gap-2' : 'space-y-1'}>
    <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {field.label}{field.help && <span className="ml-1 normal-case font-normal tracking-normal">· {field.help}</span>}
    </label>
    {children}
  </div>
);

const newId = () => Math.random().toString(36).slice(2, 10);

const SectionEditor = () => {
  const { editing, closeEditor, content, save, reset } = useSite();
  const [draft, setDraft] = useState<any>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editing) return;
    setDraft(structuredClone(content[editing])); setOpen(null); setError('');
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!editing || !draft) return null;
  const folder = uploadFolder(editing);
  const isProfile = editing === 'profile';
  const fields = itemFields[editing] || [];
  const list = draft as ListSection;
  const setItems = (items: Item[]) => setDraft({ ...list, items });

  const onSave = async () => {
    setBusy(true); setError('');
    try {
      const clean = isProfile ? draft : { ...list, items: list.items.map(i => ({ ...i, tags: i.tags?.filter(Boolean), points: i.points?.filter(Boolean) })) };
      await save(editing, clean); closeEditor();
    } catch (e) { setError((e as Error).message || 'Could not save'); }
    finally { setBusy(false); }
  };
  const onReset = async () => {
    if (!confirm(`Reset "${sectionLabels[editing]}" to the built-in content? Your saved edits for this section will be removed.`)) return;
    setBusy(true);
    try { await reset(editing); closeEditor(); } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-stretch justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="flex h-full w-full max-w-3xl flex-col bg-background shadow-2xl sm:h-[92vh] sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Edit section</p>
            <h2 className="text-lg font-semibold">{sectionLabels[editing]}</h2>
          </div>
          <button onClick={closeEditor} className="rounded-lg p-2 hover:bg-muted" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
          {isProfile ? (
            profileFields.map(f => (
              <Row key={f.key} field={f}>
                <FieldInput field={f} folder={folder} value={(draft as Profile)[f.key as keyof Profile]} onChange={v => setDraft({ ...draft, [f.key]: v })} />
              </Row>
            ))
          ) : (
            <>
              <div className="grid gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Section heading</label>
                  <input className={inputCls} value={list.title || ''} onChange={e => setDraft({ ...list, title: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Intro text</label>
                  <AutoTextarea className={inputCls} minRows={2} value={list.intro || ''} onChange={e => setDraft({ ...list, intro: e.target.value })} />
                </div>
              </div>

              {fields.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Entries ({list.items.length})</h3>
                    <button onClick={() => { setItems([{ id: newId(), title: 'New entry' }, ...list.items]); setOpen(0); }}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                      <Plus className="h-3.5 w-3.5" /> Add entry
                    </button>
                  </div>
                  {list.items.map((it, i) => (
                    <div key={it.id || i} className="rounded-xl border border-border">
                      <div className="flex items-center gap-2 px-3 py-2">
                        <button className="flex min-w-0 flex-1 items-center gap-2 text-left" onClick={() => setOpen(open === i ? null : i)}>
                          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                          <span className="truncate text-sm font-medium">{it.title || '(untitled)'}</span>
                          {it.hidden && <EyeOff className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
                        </button>
                        <button title="Move up" className="p-1 hover:text-primary" onClick={() => { const a = [...list.items]; if (i > 0) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; setItems(a); } }}><ArrowUp className="h-4 w-4" /></button>
                        <button title="Move down" className="p-1 hover:text-primary" onClick={() => { const a = [...list.items]; if (i < a.length - 1) { [a[i + 1], a[i]] = [a[i], a[i + 1]]; setItems(a); } }}><ArrowDown className="h-4 w-4" /></button>
                        <button title="Duplicate" className="p-1 hover:text-primary" onClick={() => { const a = [...list.items]; a.splice(i + 1, 0, { ...structuredClone(it), id: newId(), title: it.title + ' (copy)' }); setItems(a); }}><Copy className="h-4 w-4" /></button>
                        <button title="Delete" className="p-1 text-red-600" onClick={() => { if (confirm(`Delete "${it.title}"?`)) setItems(list.items.filter((_, j) => j !== i)); }}><Trash2 className="h-4 w-4" /></button>
                      </div>
                      {open === i && (
                        <div className="space-y-4 border-t border-border px-3 py-4">
                          {fields.map(f0 => {
                            const f = f0.dynamic === 'parents'
                              ? { ...f0, options: list.items.filter(x => !x.parent && x.id !== it.id).map(x => x.id), labels: Object.fromEntries(list.items.map(x => [x.id, x.title])) }
                              : f0;
                            return (
                            <Row key={f.key} field={f}>
                              <FieldInput field={f} folder={folder} value={(it as any)[f.key]}
                                onChange={v => setItems(list.items.map((x, j) => j === i ? { ...x, [f.key]: v } : x))} />
                            </Row>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <button onClick={onReset} disabled={busy} className="inline-flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
            <RotateCcw className="h-3.5 w-3.5" /> Reset to built-in content
          </button>
          <div className="flex items-center gap-2">
            {error && <span className="text-xs text-destructive">{error}</span>}
            <button onClick={closeEditor} className="flex-1 rounded-lg border border-border px-4 py-2 text-sm font-medium sm:flex-none">Cancel</button>
            <button onClick={onSave} disabled={busy} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60 sm:flex-none">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionEditor;
