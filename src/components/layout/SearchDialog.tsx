import { useId, useMemo, useState, type RefObject } from 'react';
import { Link, useNavigate } from 'react-router';
import { Search } from 'lucide-react';
import { Sheet } from './Sheet.tsx';
import { queryCatalog } from '../../lib/catalog.ts';
import { Price } from '../ui/Price.tsx';

const SUGGESTIONS = ['cat', 'moon', 'washi', 'peach', 'notebook'];

interface Props {
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}

export function SearchDialog({ open, onClose, returnFocus }: Props) {
  const id = useId();
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const term = q.trim();
  const matches = useMemo(() => (term ? queryCatalog({ q: term }) : []), [term]);

  const close = () => {
    onClose();
    setQ('');
  };

  return (
    <Sheet open={open} onClose={close} label="Search the catalog" returnFocus={returnFocus}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop', { viewTransition: true });
          close();
        }}
      >
        <label htmlFor={`${id}-q`} className="font-display text-[1.75rem] leading-tight">
          Search
        </label>
        <div className="label-field mt-4">
          <Search size={20} aria-hidden="true" />
          <input
            id={`${id}-q`}
            type="search"
            data-autofocus
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cat, moon, peach"
            aria-describedby={`${id}-count`}
          />
        </div>
      </form>

      <p id={`${id}-count`} role="status" className={`num text-sm text-ink-2 ${term ? 'mt-4' : ''}`}>
        {term ? (matches.length ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}` : `No matches for “${term}”.`) : <span className="sr-only">Popular searches</span>}
      </p>

      {term && matches.length > 0 && (
        <ul className="mt-3 divide-y divide-rule border-y border-rule">
          {matches.slice(0, 6).map((p) => (
            <li key={p.slug} className="py-1.5">
              <Link to={`/products/${p.slug}`} viewTransition onClick={close} className="group -mx-2 flex items-center gap-4 rounded-xl px-2 py-2 no-underline">
                <img src={p.images[0].src} alt="" width={56} height={70} className="h-[70px] w-14 shrink-0 rounded-xl object-cover ring-[3px] ring-ivory" />
                <span className="min-w-0 flex-1 font-semibold">
                  <span className="swipe">{p.name}</span>
                </span>
                <Price product={p} className="shrink-0 pr-1 font-semibold" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {(!term || matches.length === 0) && (
        <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Suggested searches">
          {SUGGESTIONS.map((s) => (
            <li key={s}>
              <button type="button" onClick={() => setQ(s)} className="chip">
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}

      {term && matches.length > 6 && (
        <Link to={`/shop?q=${encodeURIComponent(term)}`} viewTransition onClick={close} className="text-link mt-5 inline-flex min-h-11 items-center">
          See all {matches.length} results
        </Link>
      )}
    </Sheet>
  );
}
