import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router';
import { AnimatePresence, m } from 'motion/react';
import { site } from '../../config/site.ts';
import { linerFor } from '../../lib/liner.ts';
import { Header } from './Header.tsx';
import { Footer } from './Footer.tsx';
import { Announcer } from '../ui/Announcer.tsx';

function AnnouncementBar() {
  if (!site.announcement) return null;
  return <p className="bg-butter px-4 py-2 text-center text-sm font-bold text-ink">{site.announcement}</p>;
}

/** Thin bar while a lazy page chunk loads. */
function RouteProgress() {
  const busy = useNavigation().state !== 'idle';
  return (
    <AnimatePresence>
      {busy && (
        <m.div
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-ink"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 0.85 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </AnimatePresence>
  );
}

export function RootLayout() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useLayoutEffect(() => {
    document.documentElement.dataset.liner = linerFor(pathname);
  }, [pathname]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  // Keep the preview out of search results until launch.
  useEffect(() => {
    if (!site.demoMode || document.head.querySelector('meta[name="robots"]')) return;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.append(meta);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-ivory"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <RouteProgress />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <Announcer />
      {/* The first page of a visit always has the key 'default', so key it by path or pages share one position. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </>
  );
}
