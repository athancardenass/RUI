import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { m, useReducedMotion } from 'motion/react';
import { collections, getCollection, products } from '../../lib/catalog.ts';
import { Price } from '../ui/Price.tsx';
import { Peel } from '../journal/Peel.tsx';
import { TURN } from './Hero.tsx';

const TILTS = [-3, 2, 3];
const TURN_SECONDS = 0.8;
const at = (id: string) => collections.findIndex((c) => c.id === id);

interface Sheet {
  colId: string;
  id: number;
  motion: 'in' | 'out' | 'still';
  start: number;
}

interface CollectionSheetProps {
  sheet: Sheet;
  top: boolean;
  flow: boolean;
  reduce: boolean;
  onDone: (id: number) => void;
}

function CollectionSheet({ sheet, top, flow, reduce, onDone }: CollectionSheetProps) {
  const { colId, id, motion, start } = sheet;
  const col = getCollection(colId) ?? collections[0];
  const items = products.filter((p) => p.collection === col.id && p.availability !== 'sold-out').slice(0, 3);
  const turn = { duration: TURN_SECONDS, ease: TURN };

  useEffect(() => {
    if (motion === 'still') return;
    const timer = window.setTimeout(() => onDone(id), TURN_SECONDS * 1000 + 80);
    return () => window.clearTimeout(timer);
  }, [id, motion, onDone]);

  return (
    <m.div
      inert={!top}
      aria-hidden={top ? undefined : true}
      className={`paper origin-left rounded-page p-3 [backface-visibility:hidden] sm:p-4 ${flow ? 'relative' : 'absolute inset-0'} ${motion === 'out' ? 'pointer-events-none' : ''}`}
      initial={motion === 'in' && !reduce ? { rotateY: -100 } : false}
      animate={{ rotateY: motion === 'out' ? -100 : 0 }}
      transition={turn}
      onAnimationComplete={() => {
        if (motion !== 'still') onDone(id);
      }}
    >
      {/* Shading toward the free right edge as the page turns, matching Hero. */}
      {motion !== 'still' && !reduce && (
        <m.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-page bg-linear-to-r from-transparent to-ink/30"
          initial={{ opacity: motion === 'in' ? 1 : 0 }}
          animate={{ opacity: motion === 'out' ? 1 : 0 }}
          transition={turn}
        />
      )}
      <ul aria-label={`${col.name} pieces`} className={`grid grid-cols-3 items-center gap-[4%] rounded-[1.25rem] px-[5%] py-[6%] lg:aspect-[12/5] lg:py-[3%] tone-${col.tone}`}>
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link to={`/products/${p.slug}`} viewTransition className="peel block rounded-card">
              <Peel src={p.cutout ?? p.images[0].src} arrive={reduce ? undefined : start + i * 0.1} tilt={TILTS[i % TILTS.length]} className="w-full" />
              <span className="mt-3 block text-center font-hand text-xl">
                <span className="sr-only">{p.name}, </span>
                <Price product={p} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </m.div>
  );
}

/** A divider page per collection: its tab along the top, turning the page over its left edge to each collection swatch. */
export function Collections() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(collections[0].id);
  const [sheets, setSheets] = useState<Sheet[]>(() => [{ colId: collections[0].id, id: 0, motion: 'still', start: 0.1 }]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const seq = useRef(0);
  const c = getCollection(active) ?? collections[0];

  useEffect(() => {
    if (reduce) {
      setSheets([{ colId: active, id: (seq.current += 1), motion: 'still', start: 0 }]);
    }
  }, [reduce, active]);

  function turnTo(next: string) {
    if (next === active) return;
    const id = (seq.current += 1);
    const forward = at(next) > at(active);
    setSheets((prev) => {
      if (reduce) return [{ colId: next, id, motion: 'still', start: 0 }];
      const here = prev.find((s) => s.colId === active && s.motion !== 'out') ?? prev[prev.length - 1];
      return forward
        ? [
            { colId: next, id, motion: 'still', start: 0.52 },
            { ...here, motion: 'out', start: 0 },
          ]
        : [
            { ...here, motion: 'still', start: 0 },
            { colId: next, id, motion: 'in', start: 0.68 },
          ];
    });
    setActive(next);
  }

  const done = useCallback(
    (id: number) =>
      setSheets((prev) => {
        const sheet = prev.find((s) => s.id === id);
        if (!sheet) return prev;
        if (sheet.motion === 'out') return prev.filter((s) => s.id !== id);
        if (sheet.motion === 'in') return [{ ...sheet, motion: 'still' }];
        return prev;
      }),
    [],
  );

  function onKey(e: KeyboardEvent, i: number) {
    const last = collections.length - 1;
    const next = e.key === 'ArrowRight' ? (i === last ? 0 : i + 1) : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    const target = collections[next].id;
    turnTo(target);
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
                onClick={() => turnTo(col.id)}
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
      <div role="tabpanel" id="collection-panel" aria-labelledby={`tab-${c.id}`} className="pages relative z-[1] rounded-page [perspective:2200px]">
        {sheets.map((sheet, i) => (
          <CollectionSheet key={sheet.id} sheet={sheet} top={sheet.colId === active && sheet.motion !== 'out'} flow={i === 0} reduce={reduce} onDone={done} />
        ))}
      </div>
    </section>
  );
}
