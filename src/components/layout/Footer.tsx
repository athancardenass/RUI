import { Link, useLocation } from 'react-router';
import { site } from '../../config/site.ts';
import { profileLinks } from '../../lib/order.ts';
import { Logo } from '../ui/Logo.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';

/** Ink footer in one row on desktop: logo, Shop, About, Contact, social icons, year. */
export function Footer() {
  const { pathname } = useLocation();
  const social = profileLinks(site.social);
  const year = new Date().getFullYear();

  const onShopClick = () => {
    if (pathname !== '/') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('stickers')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <footer className="on-ink bg-ink text-ivory">
      <div className="page flex flex-col items-start gap-x-10 gap-y-4 py-10 md:flex-row md:items-center md:py-12">
        <Logo size="lg" className="md:mr-auto" />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link to="/#stickers" viewTransition={pathname !== '/'} onClick={onShopClick} className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold whitespace-nowrap no-underline hover:underline">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/about" viewTransition className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold whitespace-nowrap no-underline hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" viewTransition className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold whitespace-nowrap no-underline hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <ul className="flex gap-2" aria-label="RÜI on social media">
          {(['messenger', 'instagram', 'facebook'] as const).map((p) => {
            const Icon = PLATFORM_ICON[p];
            return (
              <li key={p}>
                <a
                  href={social[p].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn border border-ivory/30 text-ivory hover:text-ink"
                  aria-label={`${PLATFORM_NAME[p]} (opens in a new tab)`}
                >
                  <Icon />
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-sm font-medium">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
