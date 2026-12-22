import { useRef } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/catalog.ts';
import { getCategory, products, shortName } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { Price } from '../ui/Price.tsx';
import { AVAILABILITY_LABEL } from '../ui/AvailabilityTag.tsx';
import { WishlistButton } from '../product/WishlistButton.tsx';
import { Stick } from '../journal/Stick.tsx';
import { Peel } from '../journal/Peel.tsx';
import { Tape, type TapePrint } from '../journal/Tape.tsx';

// Scraps are glued down by hand: each at its own tilt, under its own strip of tape.
const TILT = [-3, 2, -2, 3, -1];
const PRINTS: TapePrint[] = ['candy', 'dots', 'check', 'stripes', 'candy'];

/**
 * One new piece as a scrap in the journal: a square of colored paper in its shelf's color with the
 * sticker on it, put down and taped as it scrolls into view; under it, the name in the hand, the
 * price, the stock note when there is one, and the heart beside them.
 */
function Scrap({ product, i }: { product: Product; i: number }) {
  const art = useRef<HTMLSpanElement>(null);
  const tone = getCategory(product.category)?.tone ?? 'sage';
  const [first] = product.images;
  return (
    <li className="min-w-0">
      <article className="peel group relative">
        <Stick delay={i * 0.08} tilt={TILT[i % TILT.length]} className="relative">
          {/* The scrap arrives with its tape; the sticker on it fills about three quarters of it. */}
          <div className={`grid aspect-square place-items-center rounded-md p-[12%] tone-${tone}`}>
            <Peel src={product.cutout ?? first.src} alt={first.alt} artRef={art} className="w-full" />
          </div>
          <Tape print={PRINTS[i % PRINTS.length]} delay={0.3 + i * 0.08} className="absolute -top-2.5 left-1/2 h-5 w-[44%] -translate-x-1/2 -rotate-3" />
        </Stick>
        <div className="mt-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-sans text-[0.9375rem] leading-snug sm:text-base">
              <Link
                to={`/products/${product.slug}`}
                viewTransition
                onClick={() => claimPhotoTransition(art.current, product)}
                aria-label={product.name}
                className="swipe no-underline after:absolute after:inset-0 after:z-[1] after:rounded-md"
              >
                {shortName(product)}
              </Link>
            </h3>
            <p className="font-semibold">
              <Price product={product} />
            </p>
            {product.availability !== 'in-stock' && <p className="mt-0.5 font-hand text-ink-2">{AVAILABILITY_LABEL[product.availability]}</p>}
          </div>
          <WishlistButton product={product} className="relative z-[2] -mr-1 -mt-1.5 shrink-0" />
        </div>
      </article>
    </li>
  );
}

/** The newest pieces as a scrapbook page: two to a row on a phone, all five across on a wide screen. */
export function NewArrivals() {
  const items = products.filter((p) => p.isNew);
  if (!items.length) return null;

  return (
    <section aria-labelledby="new-title" className="page py-[var(--spacing-section)]">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id="new-title" className="text-section">
          New
        </h2>
        <Link to="/shop?sort=newest" viewTransition aria-label="See all, newest first" className="text-link text-lg">
          See all
        </Link>
      </div>
      <div className="paper pages relative mt-10 px-[clamp(1.25rem,4vw,3.5rem)] pb-[clamp(2.25rem,4vw,3.5rem)] pt-[clamp(1.75rem,3vw,2.5rem)]">
        {/* Between two scraps at every width, so it never lies on their own tape. */}
        <Tape print="stripes" className="absolute -top-3.5 left-[calc(50%-4rem)] h-7 w-32 rotate-2 sm:left-[calc(66%-4rem)] lg:left-[calc(79%-4rem)]" />
        <ul aria-label="New pieces" className="grid grid-cols-2 gap-x-[clamp(1.25rem,3vw,2.5rem)] gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((p, i) => (
            <Scrap key={p.slug} product={p} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
