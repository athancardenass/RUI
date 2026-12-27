import { useMemo } from 'react';
import { Link } from 'react-router';
import { Heart, Minus, Plus } from 'lucide-react';
import type { Product } from '../types/catalog.ts';
import { getProduct, isOrderable, priceRange } from '../lib/catalog.ts';
import { bundleTotals } from '../lib/bundle.ts';
import { productUrl, type OrderIntent, type OrderLine } from '../lib/order.ts';
import { MAX_QTY, clampQty, useWishlist } from '../store/wishlist.ts';
import { useAnnouncer } from '../store/announcer.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { ProductCard } from '../components/product/ProductCard.tsx';
import { OrderSlip, type SlipTotals } from '../components/order/OrderSlip.tsx';
import { EmptyPage } from '../components/journal/EmptyPage.tsx';

export default function WishlistPage() {
  useDocumentMeta({ title: 'Wishlist', description: 'Your saved RÜI favorites, ready to ask about in one message.' });
  const slugs = useWishlist((s) => s.slugs);
  const qtyMap = useWishlist((s) => s.qty);
  const setQty = useWishlist((s) => s.setQty);
  const announce = useAnnouncer((s) => s.announce);

  const items = useMemo(() => slugs.map(getProduct).filter((p): p is Product => Boolean(p)), [slugs]);
  const orderable = useMemo(() => items.filter((p) => isOrderable(p.availability)), [items]);
  const allSoldOut = items.length > 0 && orderable.length === 0;
  const intent: OrderIntent = allSoldOut ? 'restock' : 'order';

  const { lines, totals } = useMemo<{ lines: OrderLine[]; totals?: SlipTotals }>(() => {
    const active = allSoldOut ? items : orderable;
    const origin = window.location.origin;
    const nextLines: OrderLine[] = active.map((p) => {
      const q = clampQty(qtyMap[p.slug]);
      const { min, max } = priceRange(p);
      return {
        name: p.name,
        sku: p.sku,
        qty: q,
        price: allSoldOut ? undefined : min * q,
        from: allSoldOut ? undefined : min !== max,
        url: productUrl(origin, p.slug),
      };
    });
    if (allSoldOut || active.length === 0) return { lines: nextLines, totals: undefined };
    const bundle = bundleTotals(active.map((p) => ({ product: p, qty: clampQty(qtyMap[p.slug]) })));
    const from = active.some((p) => priceRange(p).min !== priceRange(p).max);
    return { lines: nextLines, totals: { ...bundle, from } };
  }, [allSoldOut, items, orderable, qtyMap]);

  function step(p: Product, delta: number) {
    const current = clampQty(qtyMap[p.slug]);
    const next = Math.min(MAX_QTY, Math.max(1, current + delta));
    if (next === current) return;
    setQty(p.slug, next);
    announce(`${p.name}, quantity ${next}.`);
  }

  return (
    <>
      <PageBanner title="Wishlist" />
      <div className="page pb-[var(--spacing-section)]">
        {items.length === 0 ? (
          <EmptyPage title="Nothing saved yet" text="Tap a heart to keep a piece here." mark={<Heart size={30} aria-hidden="true" />}>
            <Link to="/shop" viewTransition className="btn btn-primary">
              Shop
            </Link>
          </EmptyPage>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            {/* ProductGrid's die-line rhythm, kept local because the order note sits beside the pieces. */}
            <h2 className="sr-only">Saved pieces</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:col-span-7 lg:grid-cols-2 xl:col-span-8 xl:grid-cols-3 xl:gap-x-10">
              {items.map((p) => {
                const q = clampQty(qtyMap[p.slug]);
                return (
                  <li key={p.slug} className="min-w-0">
                    <ProductCard product={p} />
                    <div className="mt-3 inline-flex items-center rounded-[0.625rem] bg-ivory text-ink shadow-chip ring-1 ring-rule">
                      <button
                        type="button"
                        disabled={q <= 1}
                        aria-label={`One fewer ${p.name}`}
                        onClick={() => step(p, -1)}
                        className="grid size-11 place-items-center rounded-l-[0.625rem] transition-colors duration-200 hover:bg-butter/60 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        <Minus size={16} aria-hidden="true" />
                      </button>
                      <span className="num min-w-[2.25ch] px-1 text-center font-semibold">
                        <span className="sr-only">{p.name} quantity: </span>
                        {q}
                      </span>
                      <button
                        type="button"
                        disabled={q >= MAX_QTY}
                        aria-label={`One more ${p.name}`}
                        onClick={() => step(p, 1)}
                        className="grid size-11 place-items-center rounded-r-[0.625rem] transition-colors duration-200 hover:bg-butter/60 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        <Plus size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28">
                <OrderSlip lines={lines} intent={intent} totals={totals} />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
