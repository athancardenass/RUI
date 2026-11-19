import { useMemo } from 'react';
import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import type { Product } from '../types/catalog.ts';
import { getProduct } from '../lib/catalog.ts';
import { productUrl, type OrderLine } from '../lib/order.ts';
import { useWishlist } from '../store/wishlist.ts';
import { useAnnouncer } from '../store/announcer.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { ProductCard } from '../components/product/ProductCard.tsx';
import { OrderSlip } from '../components/order/OrderSlip.tsx';
import { EmptyPage } from '../components/journal/EmptyPage.tsx';

export default function WishlistPage() {
  useDocumentMeta({ title: 'Wishlist', description: 'Your saved RÜI favorites, ready to ask about in one message.' });
  const slugs = useWishlist((s) => s.slugs);
  const remove = useWishlist((s) => s.remove);
  const announce = useAnnouncer((s) => s.announce);
  const items = useMemo(() => slugs.map(getProduct).filter((p): p is Product => Boolean(p)), [slugs]);
  const lines = useMemo<OrderLine[]>(
    () => items.map((p) => ({ name: p.name, sku: p.sku, url: productUrl(window.location.origin, p.slug) })),
    [items],
  );
  const n = items.length;

  return (
    <>
      <PageBanner
        title="Your wishlist"
        lead={n ? `${n} saved ${n === 1 ? 'piece' : 'pieces'}. Your list stays in this browser, even after you close the tab.` : 'Save the pieces you love and they will wait for you here.'}
      />
      <div className="page pb-[var(--spacing-section)]">
        {n === 0 ? (
          <EmptyPage title="Nothing saved yet" text="Tap the heart on any product and it lands here, ready to ask about in one message." mark={<Heart size={30} aria-hidden="true" />}>
            <Link to="/shop" viewTransition className="btn btn-primary">
              Browse the catalog
            </Link>
          </EmptyPage>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            {/* ProductGrid's die-line rhythm, kept local so each sticker can carry its Remove action. */}
            <h2 className="sr-only">Saved pieces</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:col-span-7 lg:grid-cols-2 xl:col-span-8 xl:grid-cols-3 xl:gap-x-10">
              {items.map((p) => (
                <li key={p.slug} className="min-w-0">
                  <ProductCard product={p} />
                  <button
                    type="button"
                    onClick={() => {
                      remove(p.slug);
                      announce(`${p.name} removed from your wishlist.`);
                    }}
                    className="text-link mt-2 inline-flex min-h-11 items-center text-sm"
                    aria-label={`Remove ${p.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28">
                <OrderSlip lines={lines} intent="wishlist" heading="Ask about your wishlist" />
                <Link to="/shop" viewTransition className="text-link mt-6 inline-flex min-h-11 items-center">
                  Keep browsing
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
