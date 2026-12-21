import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useSite } from '@/lib/content';

const Footer = () => {
  const { content, isAdmin, setLoginOpen } = useSite();
  const p = content.profile;
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-serif text-xl font-semibold">{p.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{p.headline} · {p.affiliation}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Explore</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/#research" className="hover:text-foreground">Research</a></li>
            <li><Link to="/jrf-experience" className="hover:text-foreground">JRF Journey</Link></li>
            <li><Link to="/phd-journey" className="hover:text-foreground">PhD Journey</Link></li>
            <li><a href="/#publications" className="hover:text-foreground">Publications</a></li>
            <li><a href="/#beyond" className="hover:text-foreground">Beyond research</a></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Connect</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={`mailto:${p.email}`} className="break-all hover:text-foreground">{p.email}</a></li>
            {p.socials.map(s => (
              <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{s.label}</a></li>
            ))}
            <li><Link to="/resume" className="hover:text-foreground">Resume</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {p.name}. {p.location}.</p>
          {!isAdmin && (
            <button onClick={() => setLoginOpen(true)} className="inline-flex items-center gap-1 opacity-60 hover:opacity-100" aria-label="Admin">
              <Lock className="h-3 w-3" /> Admin
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
