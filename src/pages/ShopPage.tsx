import { useEffect, useId, useMemo, useState } from 'react';
import { NavLink, useParams, useSearchParams } from 'react-router';
import { Search, X } from 'lucide-react';
import type { SortKey } from '../types/catalog.ts';
import { SORTS, categories, getCategory, getCollection, isSortKey, queryCatalog } from '../lib/catalog.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { ProductGrid } from '../components/product/ProductCard.tsx';
import { StickerPicker } from '../components/ui/StickerPicker.tsx';
import NotFoundPage from './NotFoundPage.tsx';

const SUGGESTIONS = ['washi', 'moon', 'peach', 'notebook'];

export default function ShopPage() {
  const id = useId();
  const { category: catId } = useParams();
  const category = getCategory(catId);
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const sortParam = params.get('sort');
  const sort: SortKey = isSortKey(sortParam) ? sortParam : 'featured';
  const inStock = params.get('stock') === '1';
  const collection = getCollection(params.get('collection') ?? undefined);
  const [draft, setDraft] = useState(q);
  // From md the five shelves are divider tabs along the page; below it, ribbon bookmarks peeking out of it.
  const md = useMediaQuery('(min-width: 48rem)');

  useDocumentMeta({
    title: category?.name ?? collection?.name ?? 'Shop',
    description: category?.blurb ?? 'Browse every RÜI sticker sheet, washi tape, keychain and stationery piece, then order in a message.',
  });

  const update = (patch: Record<string, string | null>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(patch)) {
          if (v) next.set(k, v);
          else next.delete(k);
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  // The header search can change `q` from outside; mirror it into the field.
  useEffect(() => {
    setDraft((d) => (d.trim() === q ? d : q));
  }, [q]);

  // Typing filters as you go, written to the URL so results can be shared.
  useEffect(() => {
    const term = draft.trim();
    if (term === q) return;
    const t = setTimeout(() => update({ q: term || null }), 180);
    return () => clearTimeout(t);
  }, [draft]); // only typing schedules a write; `q` and `update` are read fresh when it fires

  const results = useMemo(() => queryCatalog({ q, category: category?.id, collection: collection?.id, inStock, sort }), [q, category?.id, collection?.id, inStock, sort]);

  if (catId && !category) return <NotFoundPage />;

  const search = params.toString() ? `?${params.toString()}` : '';
  const filtered = Boolean(q || inStock || collection);
  const clearAll = () => {
    setDraft('');
    update({ q: null, stock: null, collection: null });
  };

  return (
    <>
      <PageBanner
        title={category ? category.name : collection ? collection.name : 'The catalog'}
        lead={category?.blurb ?? collection?.blurb ?? 'Sticker sheets, washi tapes, keychains and paper goods. Save favorites, then order in a message.'}
      />

      <div className="page pb-[var(--spacing-section)]">
        {/* The shelves; NavLink's aria-current opens the one you are on. The waiting tabs and ribbons tuck
            their feet behind the page that follows (z 1); the open divider tab comes in front of it (z 2). */}
        <nav aria-label="Categories">
          <ul className={md ? 'flex gap-2 pl-9 pr-2 pt-1' : 'relative z-0 flex items-end gap-2 px-4 pt-1 [filter:var(--filter-sticker)]'}>
            <li className="flex-none">
              <NavLink
                to={{ pathname: '/shop', search }}
                end
                preventScrollReset
                className={md ? 'folder-tab' : 'ribbon ribbon-ink'}
                style={md ? { ['--tab' as string]: 'color-mix(in oklab, var(--color-ivory) 70%, var(--liner))' } : undefined}
              >
                Everything
              </NavLink>
            </li>
            {categories.map((c) => (
              <li key={c.id} className="flex-none">
                <NavLink
                  to={{ pathname: `/shop/${c.id}`, search }}
                  preventScrollReset
                  className={md ? 'folder-tab' : `ribbon tone-${c.tone}`}
                  style={md ? { ['--tab' as string]: `var(--color-${c.tone})` } : undefined}
                >
                  {c.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* The shelf's page: a sticker label to search, a sticker sheet to sort, a box to tick, then the pieces. */}
        <div className={`paper pages relative z-[1] px-[clamp(1rem,4vw,3.5rem)] pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(1.5rem,3vw,2.5rem)] ${md ? '' : '-mt-3.5'}`}>
          <div className="grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_14rem_auto] lg:items-end">
            <div className="md:col-span-2 lg:col-span-1">
              <label htmlFor={`${id}-q`} className="text-sm font-semibold">
                Search {category ? category.name.toLowerCase() : 'the catalog'}
              </label>
              <div className="label-field mt-2">
                <Search size={20} aria-hidden="true" />
                <input
                  id={`${id}-q`}
                  type="search"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Try clover, moon or gingham"
                  autoComplete="off"
                  className={draft ? 'pr-12' : ''}
                />
                {draft && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft('');
                      update({ q: null });
                    }}
                    className="icon-btn absolute right-1 top-1/2 -translate-y-1/2"
                    aria-label="Clear search"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            <StickerPicker label="Sort by" options={SORTS} value={sort} onChange={(k) => update({ sort: k === 'featured' ? null : k })} />
            {/* A box ticked by hand: the mark draws itself when the box is checked. */}
            <label className="inline-flex min-h-[3.25rem] cursor-pointer items-center gap-3 self-end rounded-lg font-semibold has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-ink">
              <input type="checkbox" checked={inStock} onChange={(e) => update({ stock: e.target.checked ? '1' : null })} className="sr-only" />
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
                <rect x="2.5" y="2.5" width="23" height="23" rx="6" stroke="currentColor" strokeWidth="2" />
                <path className="tick-mark" pathLength={1} d="M7.5 14.5l4.5 4.5 8.5-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Hide sold out
            </label>
          </div>

          <div className="mt-5 flex min-h-11 flex-wrap items-center gap-3">
            <p role="status" className="num font-hand text-xl">
              {results.length} {results.length === 1 ? 'piece' : 'pieces'}
              {q && ` for “${q}”`}
            </p>
            {collection && (
              <button type="button" onClick={() => update({ collection: null })} aria-label={`Collection: ${collection.name}, remove filter`} className="chip pr-3">
                <span aria-hidden="true" className={`size-3.5 rounded-full ring-2 ring-ivory tone-${collection.tone}`} />
                Collection: {collection.name}
                <X size={16} aria-hidden="true" />
              </button>
            )}
            {filtered && (
              <button type="button" onClick={clearAll} className="text-link min-h-11 text-sm">
                Clear filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <>
              <h2 className="sr-only">Pieces</h2>
              <ProductGrid products={results} eagerCount={4} className="mt-6 border-t border-dashed border-cut pt-8" />
            </>
          ) : (
            <div className="mt-6 max-w-xl border-t border-dashed border-cut pt-8">
              <h2 className="text-title">{q ? `Nothing matches “${q}”` : 'Nothing matches these filters'}</h2>
              <p className="mt-3 text-ink-2">Try one of these, or clear the filters to see everything.</p>
              <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Suggested searches">
                {SUGGESTIONS.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(s);
                        update({ q: s });
                      }}
                      className="chip"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={clearAll} className="btn btn-primary mt-8">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
