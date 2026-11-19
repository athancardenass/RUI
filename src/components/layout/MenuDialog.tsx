import type { RefObject } from 'react';
import { NavLink } from 'react-router';
import { Sheet } from './Sheet.tsx';
import { categories } from '../../lib/catalog.ts';
import { site } from '../../config/site.ts';
import { profileLinks } from '../../lib/order.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';

interface Props {
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}

// NavLink marks the page you are on with aria-current; its label keeps the highlighter stroke.
const base = 'flex items-center rounded-xl font-display leading-tight no-underline';
const link = `${base} min-h-12 px-3 text-[1.875rem]`;
const sublink = `${base} min-h-11 gap-3 pl-7 pr-3 text-[1.25rem]`;

export function MenuDialog({ open, onClose, returnFocus }: Props) {
  const social = profileLinks(site.social);
  return (
    <Sheet open={open} onClose={onClose} label="Menu" returnFocus={returnFocus} placement="side">
      <nav aria-label="Mobile">
        <ul className="mt-10 space-y-1">
          <li>
            <NavLink to="/shop" end viewTransition onClick={onClose} className={link}>
              <span className="swipe">Shop everything</span>
            </NavLink>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <NavLink to={`/shop/${c.id}`} viewTransition onClick={onClose} className={sublink}>
                <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-full ring-2 ring-ivory tone-${c.tone}`} />
                <span className="swipe">{c.name}</span>
              </NavLink>
            </li>
          ))}
          <li className="pt-3">
            <NavLink to="/wishlist" viewTransition onClick={onClose} className={link}>
              <span className="swipe">Wishlist</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" viewTransition onClick={onClose} className={link}>
              <span className="swipe">About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" viewTransition onClick={onClose} className={link}>
              <span className="swipe">Contact</span>
            </NavLink>
          </li>
        </ul>
      </nav>
      <ul className="mt-8 flex gap-2 border-t border-rule pt-6" aria-label="RÜI on social media">
        {(['instagram', 'facebook', 'messenger'] as const).map((p) => {
          const Icon = PLATFORM_ICON[p];
          return (
            <li key={p}>
              <a href={social[p].href} target="_blank" rel="noopener noreferrer" className="icon-btn border border-rule" aria-label={`${PLATFORM_NAME[p]} (opens in a new tab)`}>
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
