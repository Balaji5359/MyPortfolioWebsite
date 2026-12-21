import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Satellite, ScrollText, FlaskConical, Check, Circle, CircleDot, BookOpen, Mic } from 'lucide-react';
import Section from '@/components/site/Section';
import { LinkPill, Meta, visible } from '@/components/site/ItemCard';
import Gallery from '@/components/site/Gallery';
import { useSection } from '@/lib/content';
import { getAllCards } from '@/lib/jrfApi';
import { EditButton } from '@/components/admin/Admin';

const strandIcon = (c?: string) => (c?.toLowerCase().includes('remote') ? Satellite : c?.toLowerCase().includes('histor') ? ScrollText : FlaskConical);

export const Research = () => {
  const s = useSection('research');
  const items = visible(s.items);
  const lead = items.find(i => i.featured);
  const strands = items.filter(i => i !== lead);
  return (
    <Section id="research" eyebrow="Current research" title={s.title} intro={s.intro} edit="research">
      {lead && (
        <article className="card-surface mb-6 overflow-hidden">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow mb-2 text-research">{lead.subtitle}</p>
              <h3 className="font-serif text-2xl font-semibold">{lead.title}</h3>
              <div className="mt-2"><Meta item={lead} /></div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{lead.description}</p>
              {!!lead.links?.length && <div className="mt-4 flex flex-wrap gap-4">{lead.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
            </div>
            <div className="rounded-xl bg-research-soft p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-research">Partners & funding</p>
              <ul className="space-y-2">
                {lead.tags?.map(t => <li key={t} className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-research" />{t}</li>)}
              </ul>
            </div>
          </div>
          {!!lead.images?.length && <div className="px-6 pb-6 sm:px-8"><Gallery images={lead.images} max={4} /></div>}
        </article>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {strands.map(it => {
          const Icon = strandIcon(it.category);
          return (
            <article key={it.id} className="card-surface flex flex-col p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{it.subtitle}</p>
                  <h3 className="text-lg font-semibold leading-snug">{it.title}</h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{it.description}</p>
              {!!it.points?.length && (
                <ul className="mt-4 space-y-2.5">
                  {it.points.map((p, i) => <li key={i} className="flex gap-2.5 text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-research" />{p}</li>)}
                </ul>
              )}
              {!!it.images?.length && <Gallery images={it.images} className="mt-4" />}
              {!!it.tags?.length && <div className="mt-5 flex flex-wrap gap-1.5">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
              {!!it.links?.length && <div className="mt-4 flex flex-wrap gap-4">{it.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
            </article>
          );
        })}
      </div>
    </Section>
  );
};

interface Card { monthId: string; title: string; period: string; summary: string; highlights?: string[] }

export const JourneyTeaser = () => {
  const [cards, setCards] = useState<Card[] | null>(null);
  useEffect(() => { getAllCards().then(r => setCards(r.cards || [])).catch(() => setCards([])); }, []);
  const latest = cards?.length ? cards[cards.length - 1] : null;
  return (
    <section className="pb-4">
      <div className="container-page">
        <div className="card-surface overflow-hidden border-[hsl(var(--research)/0.3)]">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[260px_1fr]">
            <div>
              <p className="eyebrow mb-2 text-research">JRF Journey</p>
              <h3 className="font-serif text-2xl font-semibold">Monthly research log</h3>
              <p className="mt-2 text-sm text-muted-foreground">What I work on each month: tasks, milestones, photos and links.</p>
              {cards && <p className="mt-4 text-sm"><span className="font-serif text-3xl font-semibold text-research">{cards.length}</span> <span className="text-muted-foreground">months logged</span></p>}
            </div>
            <div className="min-w-0 rounded-xl bg-muted/50 p-5">
              {!cards ? (
                <div className="space-y-3"><div className="h-4 w-1/3 animate-pulse rounded bg-muted" /><div className="h-5 w-3/4 animate-pulse rounded bg-muted" /><div className="h-16 animate-pulse rounded bg-muted" /></div>
              ) : latest ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Latest · {latest.period}</p>
                  <h4 className="mt-1 font-semibold leading-snug">{latest.title}</h4>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{latest.summary}</p>
                  {!!latest.highlights?.length && (
                    <ul className="mt-3 space-y-1.5">{latest.highlights.slice(0, 3).map((h, i) => <li key={i} className="flex gap-2 text-sm"><span className="text-research">★</span><span className="line-clamp-2">{h}</span></li>)}</ul>
                  )}
                </>
              ) : <p className="text-sm text-muted-foreground">Monthly updates will appear here.</p>}
              <Link to="/jrf-experience" className="link-arrow mt-4">Open the full journey <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const stepIcon = { done: Check, current: CircleDot, next: Circle } as const;

export const PhD = () => {
  const s = useSection('phd');
  const items = visible(s.items);
  return (
    <Section id="phd" eyebrow="Doctoral research" title={s.title} intro={s.intro} edit="phd">
      <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map(it => {
          const st = (it.status as keyof typeof stepIcon) || 'next';
          const Icon = stepIcon[st] || Circle;
          return (
            <li key={it.id} className={`card-surface p-5 ${st === 'current' ? 'ring-2 ring-primary/50' : ''}`}>
              <div className="mb-3 flex items-center justify-between">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full ${st === 'done' ? 'bg-research text-white' : st === 'current' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-muted-foreground">{it.date}</span>
              </div>
              <h3 className="font-semibold leading-snug">{it.title}</h3>
              {it.description && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.description}</p>}
              {st === 'current' && <span className="mt-3 inline-block text-xs font-semibold text-primary">Ongoing</span>}
            </li>
          );
        })}
      </ol>
    </Section>
  );
};

const statusColor: Record<string, string> = {
  Published: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  Accepted: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Under review': 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  'In preparation': 'bg-muted text-muted-foreground',
};

export const Publications = () => {
  const pubs = useSection('publications');
  const talks = useSection('talks');
  const items = visible(pubs.items);
  const t = visible(talks.items);
  return (
    <Section id="publications" eyebrow="Outputs" title="Publications & Talks" intro={pubs.intro} edit="publications">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground"><BookOpen className="h-4 w-4" /> Publications</h3>
          {items.length ? (
            <ol className="space-y-4">
              {items.map(p => (
                <li key={p.id} className="card-surface p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {p.status && <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[p.status] || 'bg-muted'}`}>{p.status}</span>}
                    {p.date && <span className="text-xs text-muted-foreground">{p.date}</span>}
                  </div>
                  <h4 className="font-semibold leading-snug">{p.title}</h4>
                  {p.subtitle && <p className="mt-1 text-sm text-muted-foreground">{p.subtitle}</p>}
                  {p.org && <p className="mt-0.5 text-sm italic text-muted-foreground">{p.org}</p>}
                  {p.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
                  {!!p.tags?.length && <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map(x => <span key={x} className="chip">{x}</span>)}</div>}
                  {!!p.links?.length && <div className="mt-3 flex flex-wrap gap-4">{p.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
                </li>
              ))}
            </ol>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center">
              <BookOpen className="mx-auto mb-3 h-8 w-8 text-muted-foreground/60" />
              <p className="font-medium">Papers in preparation</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">Remote sensing and historical data analysis papers from the BREATHE project are being prepared for 2027.</p>
            </div>
          )}
        </div>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground"><Mic className="h-4 w-4" /> Talks & sessions</h3>
            <EditButton section="talks" />
          </div>
          <ul className="space-y-3">
            {t.map(x => (
              <li key={x.id} className="card-surface p-4">
                <p className="text-sm font-semibold leading-snug">{x.title}</p>
                <div className="mt-1"><Meta item={x} /></div>
                {x.description && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{x.description}</p>}
                <Gallery images={x.images} className="mt-3" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};
