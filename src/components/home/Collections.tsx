import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, m } from 'motion/react';
import { collections, getCollection, products } from '../../lib/catalog.ts';
import { Price } from '../ui/Price.tsx';
import { Stick } from '../journal/Stick.tsx';

const TILTS = [-3, 2, 3];

/** A divider page per collection: its tab along the top, its pieces stuck across a swatch of its color, the price under each. */
export function Collections() {
  const [active, setActive] = useState(collections[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = getCollection(active) ?? collections[0];
  const items = products.filter((p) => p.collection === c.id && p.availability !== 'sold-out').slice(0, 3);

  function onKey(e: KeyboardEvent, i: number) {
    const last = collections.length - 1;
    const next = e.key === 'ArrowRight' ? (i === last ? 0 : i + 1) : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(collections[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-labelledby="col-title" className="page pb-[var(--spacing-section)]">
      <h2 id="col-title" className="sr-only">
        Collections
      </h2>
      {/* The open collection's tab is the page's own paper; the others wait a little lower in their colors. */}
      {/* Beside the tabs when there is room; on a narrow phone the link wraps above them, at the right. */}
      <div className="flex flex-wrap-reverse items-center justify-between gap-x-3">
        <div role="tablist" aria-label="Collections" className="flex gap-1 pl-1 pt-1 sm:gap-2 sm:pl-9 sm:pr-2">
          {collections.map((col, i) => {
            const on = col.id === active;
            return (
              <button
                key={col.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${col.id}`}
                aria-selected={on}
                aria-controls="collection-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(col.id)}
                onKeyDown={(e) => onKey(e, i)}
                className="folder-tab max-sm:px-2 max-sm:text-sm"
                style={{ ['--tab' as string]: `var(--color-${col.tone})` }}
              >
                {col.name}
              </button>
            );
          })}
        </div>
        <Link to={`/shop?collection=${c.id}`} viewTransition aria-label={`See all ${c.name}`} className="text-link ml-auto inline-flex min-h-11 shrink-0 items-center pr-1 sm:pr-4">
          See all
        </Link>
      </div>
      <div role="tabpanel" id="collection-panel" aria-labelledby={`tab-${c.id}`} className="paper pages relative z-[1]">
        {/* A swatch of the collection's color glued to the page; its pieces are put down again each time the page turns. */}
        <AnimatePresence mode="wait">
          <m.ul
            key={c.id}
            aria-label={`${c.name} pieces`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`m-3 grid grid-cols-3 items-center gap-[4%] rounded-[1.25rem] px-[5%] py-[6%] sm:m-4 lg:aspect-[12/5] lg:py-[3%] tone-${c.tone}`}
          >
            {items.map((p, i) => (
              <li key={p.slug}>
                <Stick delay={0.1 + i * 0.1} tilt={TILTS[i % TILTS.length]}>
                  <Link to={`/products/${p.slug}`} viewTransition className="peel block rounded-card">
                    <span className="sticker scale-[1.3]">
                      <img src={p.cutout ?? p.images[0].src} alt="" width={800} height={1000} loading="lazy" className="w-full" />
                    </span>
                    <span className="mt-[14%] block text-center font-hand text-xl">
                      <span className="sr-only">{p.name}, </span>
                      <Price product={p} />
                    </span>
                  </Link>
                </Stick>
              </li>
            ))}
          </m.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
