import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { products, shortName } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import type { Product } from '../../types/catalog.ts';
import { Peel } from '../journal/Peel.tsx';
import { Price } from '../ui/Price.tsx';
import { AvailabilityTag } from '../ui/AvailabilityTag.tsx';
import { WishlistButton } from '../product/WishlistButton.tsx';

function spanFor(index: number, count: number): string {
  // Phone (< md): 2 per row; odd tail spans full width centered.
  const phone = count % 2 === 1 && index === count - 1 ? 'col-span-6' : 'col-span-3';
  // Desktop (>= md): 3 per row; remainder 2 spans 3+3 centered; remainder 1 centers last item.
  const rem = count % 3;
  const desktop =
    rem === 2 && index >= count - 2
      ? 'md:col-span-3'
      : rem === 1 && index === count - 1
        ? 'md:col-start-3 md:col-span-2'
        : 'md:col-span-2';
  return `${phone} ${desktop}`;
}

function StickerTile({ product, index, count }: { product: Product; index: number; count: number }) {
  const art = useRef<HTMLSpanElement>(null);
  const href = `/products/${product.slug}`;

  return (
    <li className={`min-w-0 ${spanFor(index, count)}`}>
      <article className="peel group relative flex flex-col items-center text-center">
        <div className="grid h-[var(--box-h)] w-full place-items-center [--box-h:155px] sm:[--box-h:220px] md:[--box-h:260px] lg:[--box-h:300px]">
          <Peel
            src={product.cutout ?? product.images[0].src}
            alt={product.images[0].alt}
            snug
            eager
            artRef={art}
            className="w-[min(100%,calc(var(--box-h)*var(--peel-ar,1)))]"
          />
        </div>
        <h3 className="mt-2 font-display text-[1.4375rem] leading-tight sm:mt-3 sm:text-[1.75rem] md:text-[2rem]">
          <Link
            to={href}
            viewTransition
            onClick={() => claimPhotoTransition(art.current, product)}
            aria-label={product.name}
            className="inline-flex min-h-11 items-center justify-center no-underline hover:underline after:absolute after:inset-0 after:z-[1] after:rounded-card"
          >
            {shortName(product)}
          </Link>
        </h3>
        <div className="mt-0.5 flex items-center justify-center gap-1">
          <Price product={product} className="text-base font-bold sm:text-lg" />
          <WishlistButton product={product} className="relative z-[2] -mr-2 bg-transparent shadow-none hover:bg-butter" />
        </div>
        {product.availability !== 'in-stock' && <AvailabilityTag availability={product.availability} className="mt-1.5" />}
      </article>
    </li>
  );
}

/** Ivory shop band: big centered stickers, 3+2 desktop and 2+2+1 phone, scaling cleanly up to 12. */
export function StickersBand() {
  return (
    <section
      id="stickers"
      aria-labelledby="stickers-heading"
      data-liner="ivory"
      className="bg-ivory text-ink"
      style={{ ['--ink-2' as string]: 'color-mix(in oklab, var(--color-ink) 80%, var(--color-ivory))' } as CSSProperties}
    >
      <h2 id="stickers-heading" className="sr-only">
        Stickers
      </h2>
      <div className="page py-16 sm:py-20 md:py-28">
        <ul className="grid grid-cols-6 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-16 md:gap-x-10 md:gap-y-20">
          {products.map((p, i) => (
            <StickerTile key={p.slug} product={p} index={i} count={products.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
