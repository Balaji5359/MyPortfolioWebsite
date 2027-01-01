import { useState } from 'react';
import { ArrowRight, FileText, Mail, MapPin, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSection } from '@/lib/content';
import { EditButton } from '@/components/admin/Admin';
import { media } from '@/lib/media';

/**
 * With a hero background photo: the photo fills the right side on desktop and a banner on phones,
 * fading into the page, and the profile photo becomes a round avatar by the name.
 * Without one: the original layout with the profile photo card on the right.
 */
const Hero = () => {
  const p = useSection('profile');
  const [bgFailed, setBgFailed] = useState(false);
  const bg = p.heroImage && !bgFailed ? media(p.heroImage) : '';

  const actions = (
    <>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="#research" className="btn-primary px-5 py-3">Explore my research <ArrowRight className="h-4 w-4" /></a>
        <Link to="/jrf-experience" className="btn-outline bg-card/80 px-5 py-3 backdrop-blur">JRF Journey</Link>
        <a href={p.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-outline bg-card/80 px-5 py-3 backdrop-blur"><FileText className="h-4 w-4" /> CV</a>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{p.location}</span>
        <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 hover:text-foreground"><Mail className="h-4 w-4" />{p.email}</a>
        {p.socials.slice(0, 2).map(s => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{s.label}</a>)}
      </div>
    </>
  );

  const rest = (
    <>
      <dl className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {p.stats.map(s => (
          <div key={s.label} className="card-surface flex flex-col-reverse px-4 py-4 sm:px-5">
            <dt className="text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
            <dd className="font-serif text-2xl font-semibold text-primary sm:text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 card-surface p-6 sm:p-8">
        <p className="eyebrow mb-3">About</p>
        <div className="space-y-4">{p.statement.split(/\n\s*\n/).map((t, i) => <p key={i} className="text-base leading-relaxed text-foreground/85 sm:text-lg">{t}</p>)}</div>
        <div className="mt-5 flex flex-wrap gap-2">{p.interests.map(t => <span key={t} className="chip-research">{t}</span>)}</div>
      </div>
    </>
  );

  if (bg) return (
    <section id="home" className="relative overflow-hidden">
      {/* Phones and tablets: photo banner that fades into the page */}
      <div aria-hidden className="pointer-events-none relative mt-16 h-[340px] sm:h-[440px] lg:hidden">
        <img src={bg} alt="" onError={() => setBgFailed(true)} fetchPriority="high"
          className="h-full w-full object-cover object-[50%_40%] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" />
      </div>
      {/* Desktop: photo on the right, fading to the left and bottom */}
      <div aria-hidden className="pointer-events-none absolute right-0 top-16 hidden h-[700px] w-[52vw] max-w-[820px] lg:block"
        style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 30%)', maskImage: 'linear-gradient(to right, transparent, black 30%)' }}>
        <img src={bg} alt="" onError={() => setBgFailed(true)} fetchPriority="high"
          className="h-full w-full object-cover object-[50%_45%] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />

      <div className="container-page relative">
        <div className="-mt-24 sm:-mt-28 lg:mt-0 lg:flex lg:min-h-[700px] lg:max-w-[50%] lg:flex-col lg:justify-center lg:pt-20">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <img src={media(p.photo)} alt={`Portrait of ${p.name}`}
              className="h-20 w-20 rounded-full border-4 border-background object-cover shadow-lg sm:h-24 sm:w-24" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip-research bg-card/90"><FlaskConical className="mr-1 h-3.5 w-3.5" />{p.headline}</span>
              <EditButton section="profile" />
            </div>
          </div>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
          <p className="mt-3 text-lg font-medium text-foreground/80 sm:text-xl">{p.affiliation}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.tagline}</p>
          {actions}
        </div>
        {rest}
      </div>
    </section>
  );

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="chip-research"><FlaskConical className="mr-1 h-3.5 w-3.5" />{p.headline}</span>
              <EditButton section="profile" />
            </div>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
            <p className="mt-3 text-lg font-medium text-foreground/80 sm:text-xl">{p.affiliation}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.tagline}</p>
            {actions}
          </div>
          <div className="order-1 mx-auto w-full max-w-[220px] sm:max-w-[280px] lg:order-2 lg:max-w-none">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/25 to-[hsl(var(--research)/0.25)] blur-2xl" />
              <img src={media(p.photo)} alt={`Portrait of ${p.name}`} fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-[1.75rem] border border-border object-cover shadow-xl" />
              {p.status && (
                <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />{p.status}
                </span>
              )}
            </div>
          </div>
        </div>
        {rest}
      </div>
    </section>
  );
};

export default Hero;
