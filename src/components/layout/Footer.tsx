import { Link } from 'react-router';
import { site } from '../../config/site.ts';
import { profileLinks } from '../../lib/order.ts';
import { Logo } from '../ui/Logo.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';

const LINKS = [
  ['/shop', 'Shop'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/wishlist', 'Wishlist'],
] as const;

/** The back of the sheet: an ink liner with one row, the logo, the links, the chats and the small print. */
export function Footer() {
  const social = profileLinks(site.social);
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink bg-ink text-ivory">
      <div className="page flex flex-col items-start gap-x-10 gap-y-4 py-10 md:flex-row md:items-center md:py-12">
        <Logo size="lg" className="md:mr-auto" />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <Link to={to} viewTransition className="swipe inline-flex min-h-11 items-center whitespace-nowrap no-underline">
                  {label}
                </Link>
              </li>
            ))}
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
        <p className="text-sm">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
