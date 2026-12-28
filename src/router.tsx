import type { ComponentType } from 'react';
import { createBrowserRouter, isRouteErrorResponse, Link, Navigate, useRouteError } from 'react-router';
import { RootLayout } from './components/layout/RootLayout.tsx';
import HomePage from './pages/HomePage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

function RouteError() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="page grid min-h-svh place-items-center bg-butter py-20 text-center text-ink">
      <div>
        <p className="font-display text-[2.5rem] leading-none">RÜI</p>
        <h1 className="mt-6 font-display text-page">{missing ? 'Not found' : 'Oops'}</h1>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload
          </button>
          <Link to="/" className="btn">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

function Loading() {
  return (
    <div className="grid min-h-svh place-items-center bg-butter text-ink" role="status">
      <p className="font-display text-[3rem] leading-none">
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
      { path: 'shop', element: <Navigate to="/#stickers" replace /> },
      { path: 'shop/*', element: <Navigate to="/#stickers" replace /> },
      { path: 'products/:slug', lazy: page(() => import('./pages/ProductPage.tsx')) },
      { path: 'wishlist', lazy: page(() => import('./pages/WishlistPage.tsx')) },
      { path: 'about', lazy: page(() => import('./pages/AboutPage.tsx')) },
      { path: 'contact', lazy: page(() => import('./pages/ContactPage.tsx')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
