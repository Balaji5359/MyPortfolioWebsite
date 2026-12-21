import { useMemo, useState } from 'react';
import { GraduationCap, Award, ChevronDown } from 'lucide-react';
import Section from '@/components/site/Section';
import ItemCard, { LinkPill, Meta, visible } from '@/components/site/ItemCard';
import Gallery from '@/components/site/Gallery';
import { useSection } from '@/lib/content';
import { EditButton } from '@/components/admin/Admin';
import { media } from '@/lib/media';

export const Experience = () => {
  const s = useSection('experience');
  return (
    <Section id="experience" eyebrow="Career" title={s.title} intro={s.intro} edit="experience">
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {visible(s.items).map(it => (
          <li key={it.id} className="relative">
            <span className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-background sm:-left-[39px] ${it.featured ? 'bg-research' : 'bg-primary'}`} />
            <article className={`card-surface p-5 sm:p-6 ${it.featured ? 'border-[hsl(var(--research)/0.35)]' : ''}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{it.title}</h3>
                  <p className="font-medium text-primary">{it.org}</p>
                </div>
                <div className="text-sm text-muted-foreground sm:text-right">
                  <p>{it.date}</p><p>{it.location}</p>
                </div>
              </div>
              {it.subtitle && <span className="chip-research mt-3">{it.subtitle}</span>}
              {!!it.points?.length && (
                <ul className="mt-4 space-y-2">
                  {it.points.map((p, i) => <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />{p}</li>)}
                </ul>
              )}
              {!!it.tags?.length && <div className="mt-4 flex flex-wrap gap-1.5">{it.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
              {!!it.links?.length && <div className="mt-4 flex flex-wrap gap-4">{it.links.map(l => <LinkPill key={l.url} l={l} />)}</div>}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export const Projects = () => {
  const s = useSection('projects');
  const all = visible(s.items);
  const cats = useMemo(() => ['All', ...Array.from(new Set(all.map(i => i.category).filter(Boolean))) as string[]], [all]);
  const [cat, setCat] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const list = all.filter(i => cat === 'All' || i.category === cat).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const shown = showAll ? list : list.slice(0, 6);
  return (
    <Section id="projects" eyebrow="Engineering" title={s.title} intro={s.intro} edit="projects">
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {cats.map(c => (
          <button key={c} onClick={() => { setCat(c); setShowAll(false); }}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${cat === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(it => <ItemCard key={it.id} item={it} />)}
      </div>
      {list.length > 6 && (
        <div className="mt-8 text-center">
          <button onClick={() => setShowAll(!showAll)} className="btn-outline">
            {showAll ? 'Show fewer' : `Show all ${list.length} projects`} <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </Section>
  );
};

export const Background = () => {
  const edu = useSection('education');
  const skills = useSection('skills');
  const certs = useSection('certifications');
  const [allBadges, setAllBadges] = useState(false);
  const items = visible(certs.items);
  const featured = items.filter(i => i.featured);
  const badges = items.filter(i => !i.featured);
  return (
    <Section id="background" eyebrow="Foundations" title="Education, Skills & Certifications">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground"><GraduationCap className="h-4 w-4" /> Education</h3>
            <EditButton section="education" />
          </div>
          <ol className="space-y-3">
            {visible(edu.items).map(e => (
              <li key={e.id} className="card-surface p-4 sm:p-5">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="font-semibold leading-snug">{e.title}</h4>
                  <span className="text-xs text-muted-foreground">{e.date}</span>
                </div>
                <p className="text-sm text-primary">{e.org}</p>
                {e.description && <p className="mt-1 text-sm text-muted-foreground">{e.description}</p>}
                <Gallery images={e.images} variant="strip" max={2} className="mt-3 max-w-[40%]" />
              </li>
            ))}
          </ol>
        </div>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Skills</h3>
            <EditButton section="skills" />
          </div>
          <div className="space-y-3">
            {visible(skills.items).map(g => (
              <div key={g.id} className="card-surface p-4 sm:p-5">
                <p className="mb-2.5 text-sm font-semibold">{g.title}</p>
                <div className="flex flex-wrap gap-1.5">{g.tags?.map(t => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground"><Award className="h-4 w-4" /> Certifications</h3>
          <EditButton section="certifications" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map(c => (
            <article key={c.id} className="card-surface flex gap-4 p-5">
              {c.image && <img src={media(c.image)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-lg border border-border bg-white object-contain p-1" />}
              <div className="min-w-0">
                <h4 className="font-semibold leading-snug">{c.title}</h4>
                <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{c.description}</p>
                <div className="mt-2 flex flex-wrap gap-x-4">{c.links?.map(l => <LinkPill key={l.url} l={l} />)}</div>
              </div>
            </article>
          ))}
        </div>
        {badges.length > 0 && (
          <div className="mt-4 card-surface p-5">
            <button onClick={() => setAllBadges(!allBadges)} className="flex w-full items-center justify-between text-left">
              <span className="text-sm font-semibold">AWS training badges <span className="font-normal text-muted-foreground">({badges.length})</span></span>
              <ChevronDown className={`h-4 w-4 transition-transform ${allBadges ? 'rotate-180' : ''}`} />
            </button>
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-10">
              {(allBadges ? badges : badges.slice(0, 10)).map(bd => {
                const img = <img src={media(bd.image)} alt={bd.title} title={bd.title} loading="lazy" className="aspect-square w-full rounded-lg object-contain transition-transform hover:scale-105" />;
                const url = bd.links?.[0]?.url;
                return <div key={bd.id}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{img}</a> : img}</div>;
              })}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};

export { Meta };
