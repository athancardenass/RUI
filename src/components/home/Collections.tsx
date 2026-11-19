import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, m } from 'motion/react';
import { collections, getCollection, products } from '../../lib/catalog.ts';
import { Price } from '../ui/Price.tsx';
import { Stick } from '../journal/Stick.tsx';

const TILTS = [-3, 2, 3];

/** A divider page per collection: its tab along the top, its pieces stuck on a half page in its color. */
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
      <h2 id="col-title" className="text-section">
        Little worlds to collect
      </h2>
      {/* The open collection's tab is the page's own paper; the others wait a little lower in their colors. */}
      <div role="tablist" aria-label="Collections" className="mt-10 flex gap-2 pl-4 pr-2 pt-1 sm:pl-9">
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
              className="folder-tab"
              style={{ ['--tab' as string]: `var(--color-${col.tone})` }}
            >
              {col.name}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="collection-panel" aria-labelledby={`tab-${c.id}`} className="paper pages relative z-[1] grid lg:grid-cols-12">
        {/* A swatch of the collection's color glued to the page; its pieces are put down again each time the page turns. */}
        <AnimatePresence mode="wait">
          <m.ul
            key={c.id}
            aria-label={`${c.name} pieces`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`m-3 grid grid-cols-3 items-center gap-[6%] rounded-[1.25rem] px-[8%] py-[10%] sm:m-4 lg:col-span-7 tone-${c.tone}`}
          >
            {items.map((p, i) => (
              <li key={p.slug}>
                <Stick delay={0.1 + i * 0.1} tilt={TILTS[i % TILTS.length]}>
                  <Link to={`/products/${p.slug}`} viewTransition aria-label={p.name} className="peel block rounded-card">
                    <span className="sticker scale-[1.3]">
                      <img src={p.cutout ?? p.images[0].src} alt="" width={800} height={1000} loading="lazy" className="w-full" />
                    </span>
                  </Link>
                </Stick>
              </li>
            ))}
          </m.ul>
        </AnimatePresence>
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2rem,4vw,3.5rem)] lg:col-span-5">
          <h3 className="text-title">{c.name}</h3>
          <p className="mt-3 max-w-[34ch] text-lead text-ink-2">{c.blurb}</p>
          <ul className="mt-7 divide-y divide-dashed divide-cut border-y border-dashed border-cut">
            {items.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} viewTransition className="group flex min-h-14 items-center gap-4 py-3 no-underline">
                  <span className="min-w-0 flex-1 font-semibold">
                    <span className="swipe">{p.name}</span>
                  </span>
                  <Price product={p} className="shrink-0 font-semibold" />
                </Link>
              </li>
            ))}
          </ul>
          <Link to={`/shop?collection=${c.id}`} viewTransition className="btn mt-8">
            Shop {c.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
