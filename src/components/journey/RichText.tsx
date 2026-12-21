import { Fragment, ReactNode, useRef, useState } from 'react';
import { Bold, Italic, List, ListOrdered, Heading3, Link2, Eye, PenLine } from 'lucide-react';
import AutoTextarea from '@/components/admin/AutoTextarea';
import { inputCls } from '@/components/admin/Fields';

/**
 * A small, safe Markdown subset (no HTML is ever injected):
 *   **bold**  *italic*  [label](https://…)  ### heading  - bullet  1. numbered
 * Every other line is its own paragraph.
 */
const inline = (text: string, key = 0): ReactNode[] => {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\))/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[2]) out.push(<strong key={`${key}-${i++}`} className="font-semibold text-foreground">{m[2]}</strong>);
    else if (m[3]) out.push(<em key={`${key}-${i++}`}>{m[3]}</em>);
    else out.push(<a key={`${key}-${i++}`} href={m[5]} target={m[5].startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-2">{m[4]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

export const RichText = ({ text, className = '' }: { text?: string; className?: string }) => {
  if (!text?.trim()) return null;
  const lines = text.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    blocks.push(
      <Tag key={blocks.length} className={`space-y-1.5 pl-5 ${list.ordered ? 'list-decimal' : 'list-disc'} marker:text-primary`}>
        {list.items.map((it, i) => <li key={i} className="pl-1">{inline(it, i)}</li>)}
      </Tag>,
    );
    list = null;
  };
  lines.forEach(raw => {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const num = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || num) {
      const ordered = !!num;
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push((bullet || num)![1]);
      return;
    }
    flush();
    if (!line) return;
    const h = line.match(/^#{1,3}\s+(.*)$/);
    if (h) blocks.push(<p key={blocks.length} className="pt-1 font-semibold text-foreground">{inline(h[1])}</p>);
    else blocks.push(<p key={blocks.length}>{inline(line, blocks.length)}</p>);
  });
  flush();
  return <div className={`space-y-3 leading-relaxed ${className}`}>{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</div>;
};

/** Textarea with a formatting toolbar and a preview. Stores the Markdown subset above. */
export const RichTextEditor = ({ value, onChange, placeholder, minRows = 5 }: { value: string; onChange: (v: string) => void; placeholder?: string; minRows?: number }) => {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const [preview, setPreview] = useState(false);

  const wrap = (before: string, after = before, fallback = 'text') => {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || fallback;
    const next = value.slice(0, s) + before + sel + after + value.slice(e);
    onChange(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + sel.length); });
  };
  const prefixLines = (make: (i: number) => string) => {
    const el = ref.current; if (!el) return;
    const s = value.lastIndexOf('\n', el.selectionStart - 1) + 1;
    let e = value.indexOf('\n', el.selectionEnd); if (e === -1) e = value.length;
    const chunk = value.slice(s, e).split('\n').map((l, i) => make(i) + l.replace(/^([-*•]|\d+[.)]|#{1,3})\s+/, '')).join('\n');
    onChange(value.slice(0, s) + chunk + value.slice(e));
    requestAnimationFrame(() => el.focus());
  };
  const btn = 'rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground';
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background focus-within:ring-2 focus-within:ring-primary/40">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-border bg-muted/40 px-1.5 py-1">
        <button type="button" className={btn} title="Bold" onClick={() => wrap('**')}><Bold className="h-4 w-4" /></button>
        <button type="button" className={btn} title="Italic" onClick={() => wrap('*')}><Italic className="h-4 w-4" /></button>
        <button type="button" className={btn} title="Sub-heading" onClick={() => prefixLines(() => '### ')}><Heading3 className="h-4 w-4" /></button>
        <button type="button" className={btn} title="Bullet points" onClick={() => prefixLines(() => '- ')}><List className="h-4 w-4" /></button>
        <button type="button" className={btn} title="Numbered list" onClick={() => prefixLines(i => `${i + 1}. `)}><ListOrdered className="h-4 w-4" /></button>
        <button type="button" className={btn} title="Link" onClick={() => { const u = prompt('Link URL (https://…)'); if (u) wrap('[', `](${u.trim()})`, 'link text'); }}><Link2 className="h-4 w-4" /></button>
        <span className="ml-auto" />
        <button type="button" onClick={() => setPreview(!preview)} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10">
          {preview ? <><PenLine className="h-3.5 w-3.5" /> Write</> : <><Eye className="h-3.5 w-3.5" /> Preview</>}
        </button>
      </div>
      {preview ? (
        <div className="min-h-[120px] px-3 py-2.5 text-sm text-foreground/85">{value.trim() ? <RichText text={value} /> : <span className="text-muted-foreground">Nothing to preview</span>}</div>
      ) : (
        <AutoTextarea ref={ref} className={`${inputCls} rounded-none border-0 focus:ring-0`} minRows={minRows} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
      )}
    </div>
  );
};
