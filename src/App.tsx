import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { ContentProvider, useSite } from '@/lib/content';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import { AdminLayer } from '@/components/admin/Admin';
import Index from './pages/Index';

const JRFExperience = lazy(() => import('./pages/JRFExperience'));
const PhDJourney = lazy(() => import('./pages/PhDJourney'));
const Drop = lazy(() => import('./pages/Drop'));
const Resume = lazy(() => import('./pages/Resume'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Scrolling rules:
 * - a refresh always opens at the top of the page (no browser scroll restore, no leftover #section);
 * - links to "#section" scroll there smoothly without putting the #section in the address bar;
 * - an address that arrives with a #section (shared link, or a link from another page) scrolls there once, then the #section is removed.
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!href || a?.target === '_blank') return;
      const m = href.match(/^(\/)?#([\w-]+)$/);
      if (!m || (m[1] && window.location.pathname !== '/')) return;
      const el = document.getElementById(m[2]);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (hash) {
      const go = () => document.getElementById(hash.slice(1))?.scrollIntoView();
      requestAnimationFrame(go);
      setTimeout(() => { go(); window.history.replaceState(null, '', pathname); }, 400);
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const Layout = () => {
  const { pathname } = useLocation();
  const { ready } = useSite();
  if (!ready) return (
    <div className="flex min-h-screen items-center justify-center" aria-busy="true" aria-label="Loading">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  );
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={`flex-1 ${pathname === '/' ? '' : 'pt-16'}`}>
        <Suspense fallback={<div className="flex justify-center py-32"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>}>
          <Outlet />
        </Suspense>
      </main>
      {!/^\/(jrf-experience|phd-journey|blog|drop)/.test(pathname) && <Footer />}
      <AdminLayer />
    </div>
  );
};

const App = () => (
  <ContentProvider>
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/jrf-experience" element={<JRFExperience />} />
          <Route path="/phd-journey" element={<PhDJourney />} />
          <Route path="/drop" element={<Drop />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/aws-activities" element={<Navigate to="/#beyond" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ContentProvider>
);

export default App;
