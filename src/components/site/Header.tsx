import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock, Unlock, FileText, Linkedin, Github, Inbox, Home as HomeIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSite } from '@/lib/content';
import { media } from '@/lib/media';

export const NAV = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'Research', href: '/#research', id: 'research' },
  { label: 'JRF Journey', href: '/jrf-experience' },
  { label: 'PhD Journey', href: '/phd-journey' },
  { label: 'Publications', href: '/#publications', id: 'publications' },
  { label: 'Projects', href: '/#projects', id: 'projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

const NavLink = ({ item, active, onClick, className }: { item: typeof NAV[number]; active: boolean; onClick?: () => void; className: string }) =>
  item.href.startsWith('/#')
    ? <a href={item.href} onClick={onClick} aria-current={active ? 'page' : undefined} className={className}>{item.label}</a>
    : <Link to={item.href} onClick={onClick} aria-current={active ? 'page' : undefined} className={className}>{item.label}</Link>;

const Header = () => {
  const { content, isAdmin, setLoginOpen, logout } = useSite();
  const navigate = useNavigate();
  const [logoMenu, setLogoMenu] = useState(false);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') { setActiveId(''); return; }
    const ids = NAV.filter(n => n.id).map(n => n.id!);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [pathname]);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const isActive = (n: typeof NAV[number]) =>
    n.href === '/' ? pathname === '/' && (activeId === 'home' || activeId === '') : n.id ? n.id === activeId : pathname.startsWith(n.href);
  /** Logo and Home always go to the top of the home page, even when already there. */
  const goHome = () => {
    setOpen(false);
    if (pathname === '/') { window.history.replaceState(null, '', '/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };
  const p = content.profile;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-16 transition-all ${scrolled || open ? 'border-b border-border bg-background/95 shadow-sm backdrop-blur-md' : 'border-b border-transparent bg-background/85 backdrop-blur-md'}`}>
      <div className="container-page flex h-full items-center justify-between gap-4">
        <div className="relative min-w-0">
          <Link to="/" className="flex min-w-0 items-center gap-2.5"
            onClick={e => { if (isAdmin) { e.preventDefault(); setLogoMenu(v => !v); } else goHome(); }}>
            <img src={media('images/site/mywesitelogo.webp')} alt="" className="h-8 w-8 rounded-lg object-contain" />
            <span className="truncate font-serif text-lg font-semibold">{p.name}</span>
          </Link>
          {logoMenu && isAdmin && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setLogoMenu(false)} />
              <div className="absolute left-0 top-11 z-50 w-56 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                <button onClick={() => { setLogoMenu(false); if (pathname === '/') goHome(); else navigate('/'); }}
                  className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm hover:bg-muted"><HomeIcon className="h-4 w-4 text-muted-foreground" /> Home</button>
                <button onClick={() => { setLogoMenu(false); setOpen(false); navigate('/drop'); }}
                  className="flex w-full items-center gap-2.5 border-t border-border px-4 py-3 text-left text-sm hover:bg-muted">
                  <Inbox className="h-4 w-4 text-primary" /><span><span className="block font-medium">Drop</span><span className="block text-xs text-muted-foreground">Send files, links & notes</span></span>
                </button>
              </div>
            </>
          )}
        </div>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
          {NAV.map(n => (
            <NavLink key={n.label} item={n} active={isActive(n)} onClick={n.href === '/' ? goHome : undefined}
              className={`rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${isActive(n) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} />
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {p.socials.filter(x => /linkedin|github/i.test(x.label)).map(x => (
            <a key={x.label} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label}
              className="hidden rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground sm:inline-flex">
              {/linkedin/i.test(x.label) ? <Linkedin className="h-5 w-5" /> : <Github className="h-5 w-5" />}
            </a>
          ))}
          {isAdmin ? (
            <button onClick={logout} title="Leave admin mode"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-emerald-700 hover:bg-muted">
              <Unlock className="h-4 w-4" /> <span className="hidden sm:inline">Admin</span>
            </button>
          ) : (
            <button onClick={() => setLoginOpen(true)} aria-label="Admin"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-muted-foreground opacity-70 hover:bg-muted hover:opacity-100">
              <Lock className="h-4 w-4" /> <span className="hidden sm:inline">Admin</span>
            </button>
          )}
          <a href={p.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-primary hidden px-3.5 py-2 sm:inline-flex">
            <FileText className="h-4 w-4" /> CV
          </a>
          <button className="rounded-lg p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-background xl:hidden">
          <nav className="container-page flex flex-col py-4" aria-label="Mobile">
            {NAV.map(n => (
              <NavLink key={n.label} item={n} active={isActive(n)} onClick={n.href === '/' ? goHome : () => setOpen(false)}
                className={`border-b border-border py-4 text-lg font-medium ${isActive(n) ? 'text-primary' : ''}`} />
            ))}
            <a href="/#beyond" onClick={() => setOpen(false)} className="border-b border-border py-4 text-lg font-medium">Beyond research</a>
            <Link to="/resume" onClick={() => setOpen(false)} className="border-b border-border py-4 text-lg font-medium">Resume</Link>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.socials.map(x => <a key={x.label} href={x.url} target="_blank" rel="noopener noreferrer" className="btn-outline px-3 py-2">{x.label}</a>)}
            </div>
            <a href={p.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 py-3">
              <FileText className="h-4 w-4" /> Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
