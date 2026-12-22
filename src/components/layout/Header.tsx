import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { Heart, Menu, Search } from 'lucide-react';
import { Logo } from '../ui/Logo.tsx';
import { useWishlist } from '../../store/wishlist.ts';
import { SearchDialog } from './SearchDialog.tsx';
import { MenuDialog } from './MenuDialog.tsx';

export const NAV = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

/** The header: an ivory strip across the top of the desk. The page you are on is highlighted in butter. */
export function Header() {
  const count = useWishlist((s) => s.slugs.length);
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const searchBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Close overlays on navigation.
  useEffect(() => {
    setSearch(false);
    setMenu(false);
  }, [pathname]);

  return (
    <header data-liner="ivory" className="sticky top-0 z-40 bg-ivory shadow-card [view-transition-name:site-header]">
      <nav aria-label="Main" className="page flex h-[var(--header-h)] items-center justify-between gap-2">
        <Logo />
        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} viewTransition className="inline-flex min-h-11 items-center rounded-lg px-3.5 font-semibold no-underline">
                  <span className="swipe">{n.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <button ref={searchBtn} type="button" className="icon-btn" aria-label="Search the catalog" aria-haspopup="dialog" onClick={() => setSearch(true)}>
            <Search size={21} aria-hidden="true" />
          </button>
          <NavLink to="/wishlist" data-heart viewTransition aria-label={`Wishlist, ${count} saved`} className="icon-btn relative aria-[current=page]:bg-butter">
            <Heart size={21} aria-hidden="true" />
            {count > 0 && (
              <span aria-hidden="true" className="num absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-peach px-1 text-[0.75rem] font-semibold leading-5 text-ink ring-2 ring-ivory">
                {count}
              </span>
            )}
          </NavLink>
          <button ref={menuBtn} type="button" className="icon-btn md:hidden" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setMenu(true)}>
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </nav>
      <SearchDialog open={search} onClose={() => setSearch(false)} returnFocus={searchBtn} />
      <MenuDialog open={menu} onClose={() => setMenu(false)} returnFocus={menuBtn} />
    </header>
  );
}
