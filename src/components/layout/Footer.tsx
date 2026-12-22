import { Link } from 'react-router';
import { site } from '../../config/site.ts';
import { categories } from '../../lib/catalog.ts';
import { profileLinks } from '../../lib/order.ts';
import { Logo } from '../ui/Logo.tsx';
import { PLATFORM_NAME } from '../ui/BrandIcons.tsx';

const linkClass = 'swipe inline-flex min-h-11 items-center whitespace-nowrap no-underline';

/** The back of the sheet: an ink liner with three link columns and the small print. */
export function Footer() {
  const social = profileLinks(site.social);
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink bg-ink text-ivory">
      <div className="page grid gap-12 pb-10 pt-16 sm:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo size="lg" />
          <p className="mt-4 max-w-[28ch] text-lead">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:pt-3">
          <div>
            <h2 className="font-sans text-base font-semibold tracking-normal">Shop</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <Link to="/shop" viewTransition className={linkClass}>
                  Everything
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/shop/${c.id}`} viewTransition className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-base font-semibold tracking-normal">{site.name}</h2>
            <ul className="mt-3 space-y-1">
              {[
                ['/about', 'Our story'],
                ['/contact', 'Contact'],
                ['/wishlist', 'Wishlist'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} viewTransition className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-base font-semibold tracking-normal">Order with us</h2>
            <ul className="mt-3 space-y-1">
              {(['messenger', 'instagram', 'facebook'] as const).map((p) => (
                <li key={p}>
                  <a href={social[p].href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {PLATFORM_NAME[p]}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className="page">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-ivory/25 py-6 text-sm">
          <p>
            © {year} {site.name}
          </p>
          {site.demoMode && <p>Preview site. The stickers and their prices are real; everything else is a sample.</p>}
        </div>
      </div>
    </footer>
  );
}
