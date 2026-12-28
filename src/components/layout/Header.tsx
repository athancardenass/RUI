import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Heart } from 'lucide-react';
import { Logo } from '../ui/Logo.tsx';
import { useWishlist } from '../../store/wishlist.ts';

/**
 * Over the home hero: no bar and no logo, only Shop, Contact and wishlist heart at top right.
 * Once the hero's stickers reach the menu, and on every other page: solid ivory bar with the RÜI logo at left.
 */
export function Header() {
  const count = useWishlist((s) => s.slugs.length);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setPastHero(false);
      return;
    }
    const check = () => {
      const hero = document.getElementById('hero');
      if (!hero) return setPastHero(window.scrollY > 200);
      const tops = [...hero.querySelectorAll('a')].map((a) => a.getBoundingClientRect().top);
      setPastHero(Math.min(...tops) <= 68);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [isHome]);

  const showBar = !isHome || pastHero;

  const scrollToStickers = () => {
    if (!isHome) return;
    const el = document.getElementById('stickers');
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <header
      data-liner={showBar ? 'ivory' : undefined}
      className={`z-40 transition-[background-color,box-shadow] duration-200 ${
        isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } ${showBar ? 'bg-ivory text-ink shadow-card' : 'bg-transparent text-ink'}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[var(--header-h)] w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-[var(--spacing-gutter)]">
        {showBar ? <Logo /> : <span aria-hidden="true" />}
        <div className="flex items-center gap-0.5 sm:gap-2">
          <Link
            to="/#stickers"
            viewTransition={!isHome}
            onClick={scrollToStickers}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 font-bold no-underline hover:underline sm:px-3.5"
          >
            Shop
          </Link>
          <NavLink
            to="/contact"
            viewTransition
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 font-bold no-underline hover:underline aria-[current=page]:underline sm:px-3.5"
          >
            Contact
          </NavLink>
          <NavLink
            to="/wishlist"
            data-heart
            viewTransition
            aria-label={`Wishlist, ${count} saved`}
            className="icon-btn relative aria-[current=page]:bg-butter"
          >
            <Heart size={21} aria-hidden="true" />
            {count > 0 && (
              <span
                aria-hidden="true"
                className="num absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-peach px-1 text-[0.75rem] font-bold leading-5 text-ink ring-2 ring-ivory"
              >
                {count}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
