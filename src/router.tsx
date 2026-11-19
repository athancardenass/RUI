import type { ComponentType } from 'react';
import { createBrowserRouter, isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { RootLayout } from './components/layout/RootLayout.tsx';
import HomePage from './pages/HomePage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

// Pages other than Home load on demand, so the first visit downloads less.
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

function RouteError() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="page grid min-h-svh place-items-center py-20 text-center">
      <div>
        <p className="font-display text-[2rem]">RÜI</p>
        <h1 className="mt-6 font-display text-page">{missing ? 'This page drifted away' : 'Something went wrong'}</h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-lead text-ink-2">
          {missing ? 'The link may be old.' : 'A part of the page did not load. Reloading usually fixes it.'}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload the page
          </button>
          <Link to="/" className="btn">
            Go to the home page
          </Link>
        </div>
      </div>
    </main>
  );
}

function Loading() {
  return (
    <div className="grid min-h-svh place-items-center" role="status">
      <p className="font-display text-[2rem]">
        RÜI <span className="sr-only">is loading</span>
      </p>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <Loading />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', lazy: page(() => import('./pages/ShopPage.tsx')) },
      { path: 'shop/:category', lazy: page(() => import('./pages/ShopPage.tsx')) },
      { path: 'products/:slug', lazy: page(() => import('./pages/ProductPage.tsx')) },
      { path: 'wishlist', lazy: page(() => import('./pages/WishlistPage.tsx')) },
      { path: 'about', lazy: page(() => import('./pages/AboutPage.tsx')) },
      { path: 'contact', lazy: page(() => import('./pages/ContactPage.tsx')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
