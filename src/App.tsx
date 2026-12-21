import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { ContentProvider, useSite } from '@/lib/content';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import { AdminLayer } from '@/components/admin/Admin';
import Index from './pages/Index';

const JRFExperience = lazy(() => import('./pages/JRFExperience'));
const PhDJourney = lazy(() => import('./pages/PhDJourney'));
const Resume = lazy(() => import('./pages/Resume'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Scroll to top on page change, or to the #section in the URL. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const go = () => document.getElementById(hash.slice(1))?.scrollIntoView();
      requestAnimationFrame(go); setTimeout(go, 300);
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
      {!/^\/(jrf-experience|phd-journey|blog)/.test(pathname) && <Footer />}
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
