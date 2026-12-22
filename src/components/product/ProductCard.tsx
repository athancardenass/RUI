import { useRef } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/catalog.ts';
import { Price } from '../ui/Price.tsx';
import { AvailabilityTag } from '../ui/AvailabilityTag.tsx';
import { WishlistButton } from './WishlistButton.tsx';
import { shortName } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { Stick } from '../journal/Stick.tsx';

interface Props {
  product: Product;
  /** Load eagerly when the card is in the first screen. */
  eager?: boolean;
  /** Place in its row: each sticker is put down a beat after the one before it. */
  order?: number;
  className?: string;
}

/** A product as a die-cut sticker, its name and price printed underneath. It is put down as it scrolls into view, and peels on hover. */
export function ProductCard({ product, eager = false, order = 0, className = '' }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [first] = product.images;
  const swatches = (product.variants ?? []).filter((v) => v.swatch);
  const href = `/products/${product.slug}`;

  return (
    <article className={`peel group relative ${className}`}>
      <div className="relative aspect-square">
        {/* The owner's cutouts are cropped tight and fill the cell; the sample renders carry their own margin, so they are set larger. */}
        <Stick delay={order * 0.07} className="absolute inset-[6%]">
          <span className="sticker size-full">
            <img
              ref={imgRef}
              src={product.cutout ?? first.src}
              alt={first.alt}
              width={800}
              height={1000}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              className={`size-full object-contain ${product.sample ? 'scale-[1.3]' : ''}`}
            />
          </span>
        </Stick>
        {product.availability !== 'in-stock' && <AvailabilityTag availability={product.availability} className="absolute left-2 top-2 z-[2]" />}
        <WishlistButton product={product} className="absolute right-1 top-1 z-[2]" />
      </div>
      <div className="mt-3 flex flex-col gap-1 xl:flex-row xl:items-start xl:justify-between xl:gap-3">
        <h3 className="min-w-0 text-base leading-snug sm:text-[1.0625rem] xl:text-[1.1875rem]">
          <Link
            to={href}
            viewTransition
            onClick={() => claimPhotoTransition(imgRef.current)}
            aria-label={product.name}
            className="swipe no-underline after:absolute after:inset-0 after:z-[1] after:rounded-card"
          >
            {shortName(product)}
          </Link>
        </h3>
        <p className="shrink-0 font-semibold xl:pt-0.5">
          <Price product={product} />
        </p>
      </div>
      {swatches.length > 0 && (
        <p className="mt-2 flex items-center gap-1.5 text-sm">
          <span className="sr-only">Comes in </span>
          {swatches.map((v) => (
            <span key={v.id} title={v.name} className="flex">
              <span aria-hidden="true" className={`size-4 rounded-full ring-2 ring-ivory tone-${v.swatch}`} />
              <span className="sr-only">{v.name} </span>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}

/** One fixed die-line grid: cells keep their place, and stickers change inside them. */
export function ProductGrid({ products, eagerCount = 0, className = '' }: { products: Product[]; eagerCount?: number; className?: string }) {
  // Four across leaves a lone piece on the last row when the count is one past a multiple of four (5, 9): use three.
  const xl = products.length > 4 && products.length % 4 === 1 ? 'xl:grid-cols-3' : 'xl:grid-cols-4';
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8 xl:gap-x-10 ${xl} ${className}`}>
      {products.map((p, i) => (
        <li key={p.slug} className="min-w-0">
          <ProductCard product={p} eager={i < eagerCount} order={i % 4} />
        </li>
      ))}
    </ul>
  );
}
