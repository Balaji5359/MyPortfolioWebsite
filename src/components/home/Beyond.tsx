import { useState } from 'react';
import { ChevronDown, Send, Loader2, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import Section from '@/components/site/Section';
import ItemCard, { visible } from '@/components/site/ItemCard';
import { EditButton } from '@/components/admin/Admin';
import { useSection, useSite } from '@/lib/content';
import { callApi } from '@/lib/api';
import type { ListSectionKey } from '@/data/types';

const TABS: { key: ListSectionKey; label: string }[] = [
  { key: 'talks', label: 'Talks & sessions' },
  { key: 'events', label: 'Conferences & events' },
  { key: 'hackathons', label: 'Hackathons & awards' },
  { key: 'activities', label: 'Activities' },
  { key: 'awsjourney', label: 'AWS journey' },
];

export const Beyond = () => {
  const { content } = useSite();
  const [tab, setTab] = useState<ListSectionKey>('talks');
  const [all, setAll] = useState(false);
  const items = visible(content[tab].items);
  const shown = all ? items : items.slice(0, 6);
  return (
    <Section id="beyond" eyebrow="Beyond research" title="Community, Events & Awards"
      intro="Talks I gave, events I attended, hackathons, awards and activities from my undergraduate years and the AWS community.">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist">
          {TABS.map(t => (
            <button key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => { setTab(t.key); setAll(false); }}
              className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${tab === t.key ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              {t.label} <span className="ml-1 opacity-60">{visible(content[t.key].items).length}</span>
            </button>
          ))}
        </div>
        <EditButton section={tab} className="hidden sm:inline-flex" />
      </div>
      <div className="mb-4 sm:hidden"><EditButton section={tab} /></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(it => <ItemCard key={it.id} item={it} />)}
      </div>
      {items.length > 6 && (
        <div className="mt-8 text-center">
          <button onClick={() => setAll(!all)} className="btn-outline">
            {all ? 'Show fewer' : `Show all ${items.length}`} <ChevronDown className={`h-4 w-4 transition-transform ${all ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </Section>
  );
};

export const Contact = () => {
  const s = useSection('contact');
  const p = useSection('profile');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setState('sending');
    try { await callApi({ action: 'contact', ...form }); setState('sent'); setForm({ name: '', email: '', message: '' }); }
    catch { setState('error'); }
  };
  const field = 'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40';
  return (
    <Section id="contact" eyebrow="Get in touch" title={s.title} intro={s.intro} edit="contact" className="bg-muted/40">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <a href={`mailto:${p.email}`} className="card-surface flex items-center gap-3 p-4 hover:border-primary/40">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Mail className="h-5 w-5" /></span>
            <span className="min-w-0"><span className="block text-xs text-muted-foreground">Email</span><span className="block break-all text-sm font-medium">{p.email}</span></span>
          </a>
          <div className="card-surface flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><MapPin className="h-5 w-5" /></span>
            <span><span className="block text-xs text-muted-foreground">Based in</span><span className="block text-sm font-medium">{p.location} · {p.affiliation}</span></span>
          </div>
          <div className="flex flex-wrap gap-2">
            {p.socials.map(x => <a key={x.label} href={x.url} target="_blank" rel="noopener noreferrer" className="btn-outline px-3 py-2">{x.label}</a>)}
          </div>
        </div>
        <form onSubmit={submit} className="card-surface space-y-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Your name" className={field} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input required type="email" placeholder="Your email" className={field} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <textarea required rows={5} placeholder="Your message" className={field} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm" aria-live="polite">
              {state === 'sent' && <span className="inline-flex items-center gap-1.5 text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Message sent. I'll reply by email.</span>}
              {state === 'error' && <span className="text-destructive">Could not send. Please email me directly.</span>}
            </p>
            <button disabled={state === 'sending'} className="btn-primary px-5 py-3">
              {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
};
