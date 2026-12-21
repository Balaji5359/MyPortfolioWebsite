import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Satellite, ScrollText, FlaskConical, Check, Circle, CircleDot, BookOpen, Mic, Layers, GraduationCap } from 'lucide-react';
import Section from '@/components/site/Section';
import { LinkPill, Meta, visible } from '@/components/site/ItemCard';
import Gallery from '@/components/site/Gallery';
import { useSection } from '@/lib/content';
import { getAllCards } from '@/lib/jrfApi';

const strandIcon = (c?: string) => (c?.toLowerCase().includes('remote') ? Satellite : c?.toLowerCase().includes('histor') ? ScrollText : FlaskConical);

export const Research = () => {
  const s = useSection('research');
  const items = visible(s.items);
  const projects = items.filter(i => !i.parent);
  return (
    <Section id="research" eyebrow="Current research" title={s.title} intro={s.intro} edit="research">
      <div className="space-y-8">
        {projects.map(pr => {
          const streams = items.filter(i => i.parent === pr.id);
          return (
            <article key={pr.id} className="card-surface overflow-hidden">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  {pr.subtitle && <p className="eyebrow mb-2 text-research">{pr.subtitle}</p>}
                  <h3 className="font-serif text-2xl font-semibold sm:text-3xl">{pr.title}</h3>
                  <div className="mt-2"><Meta item={pr} /></div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{pr.description}</p>
                  {!!pr.links?.length && <div className="mt-4 flex flex-wrap gap-4">{pr.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
                </div>
                {!!pr.tags?.length && (
                  <div className="self-start rounded-xl bg-research-soft p-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-research">Partners & funding</p>
                    <ul className="space-y-2">
                      {pr.tags.map(t => <li key={t} className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 shrink-0 text-research" />{t}</li>)}
                    </ul>
                  </div>
                )}
              </div>
              {!!pr.images?.length && <div className="px-6 pb-6 sm:px-8"><Gallery images={pr.images} /></div>}
              {streams.length > 0 && (
                <div className="border-t border-border bg-muted/30 p-6 sm:p-8">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">My workstreams in this project</p>
                  <div className="grid gap-5 md:grid-cols-2">
                    {streams.map(it => {
                      const Icon = strandIcon(it.category);
                      return (
                        <div key={it.id} className="flex flex-col rounded-xl border border-border bg-card p-5 sm:p-6">
                          <div className="mb-3 flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                            <div className="min-w-0">
                              {it.subtitle && <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{it.subtitle}</p>}
                              <h4 className="font-semibold leading-snug">{it.title}</h4>
                            </div>
                          </div>
                          {it.description && <p className="text-sm leading-relaxed text-muted-foreground">{it.description}</p>}
                          {!!it.points?.length && (
                            <ul className="mt-3 space-y-2">
                              {it.points.map((p, i) => <li key={i} className="flex gap-2.5 text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-research" />{p}</li>)}
                            </ul>
                          )}
                          {!!it.images?.length && <Gallery images={it.images} className="mt-4" />}
                          {!!it.tags?.length && <div className="mt-4 flex flex-wrap gap-1.5">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
                          {!!it.links?.length && <div className="mt-3 flex flex-wrap gap-4">{it.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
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
    <Section id="phd" eyebrow="Doctoral research" title={s.title} intro={s.intro} edit="phd"
      action={<Link to="/phd-journey" className="btn-primary">Monthly PhD log <ArrowRight className="h-4 w-4" /></Link>}>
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
  Presented: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Under review': 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
};
const pubTabs = [
  { key: 'All', icon: Layers, empty: 'Papers, conferences and trainings from my PhD will appear here.' },
  { key: 'Publication', icon: BookOpen, empty: 'Papers from the BREATHE project are in preparation for 2027.' },
  { key: 'Conference', icon: Mic, empty: 'Conferences I present at or attend will be listed here.' },
  { key: 'Training', icon: GraduationCap, empty: 'Trainings, schools and workshops will be listed here.' },
];

export const Publications = () => {
  const pubs = useSection('publications');
  const items = visible(pubs.items);
  const [tab, setTab] = useState('All');
  const list = items.filter(p => tab === 'All' || (p.category || 'Publication') === tab);
  const cur = pubTabs.find(t => t.key === tab)!;
  return (
    <Section id="publications" eyebrow="Outputs" title={pubs.title} intro={pubs.intro} edit="publications">
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist">
        {pubTabs.map(t => {
          const c = t.key === 'All' ? items.length : items.filter(p => (p.category || 'Publication') === t.key).length;
          return (
            <button key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium ${tab === t.key ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <t.icon className="h-4 w-4" />{t.key === 'All' ? 'All' : t.key + 's'} <span className="opacity-60">{c}</span>
            </button>
          );
        })}
      </div>
      {list.length ? (
        <ol className="grid gap-4 md:grid-cols-2">
          {list.map(p => (
            <li key={p.id} className="card-surface flex flex-col overflow-hidden">
              {!!p.images?.length && <Gallery images={p.images} className="rounded-none" />}
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="chip-research">{p.category || 'Publication'}</span>
                  {p.status && <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[p.status] || 'bg-muted text-muted-foreground'}`}>{p.status}</span>}
                </div>
                <h4 className="font-semibold leading-snug">{p.title}</h4>
                {p.subtitle && <p className="mt-1 text-sm text-muted-foreground">{p.subtitle}</p>}
                <div className="mt-1.5"><Meta item={p} /></div>
                {p.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
                {!!p.points?.length && <ul className="mt-2 space-y-1 text-sm text-muted-foreground">{p.points.map((x, i) => <li key={i}>• {x}</li>)}</ul>}
                {!!p.tags?.length && <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map(x => <span key={x} className="chip">{x}</span>)}</div>}
                {!!p.links?.length && <div className="mt-auto flex flex-wrap gap-4 pt-3">{p.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
          <cur.icon className="mx-auto mb-3 h-8 w-8 text-muted-foreground/60" />
          <p className="mx-auto max-w-md text-sm text-muted-foreground">{cur.empty}</p>
        </div>
      )}
    </Section>
  );
};
