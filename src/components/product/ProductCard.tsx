import { useRef } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/catalog.ts';
import { Price } from '../ui/Price.tsx';
import { AvailabilityTag } from '../ui/AvailabilityTag.tsx';
import { WishlistButton } from './WishlistButton.tsx';
import { shortName } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { Peel } from '../journal/Peel.tsx';

interface Props {
  product: Product;
  eager?: boolean;
  className?: string;
}

/** A sticker card: die-cut art, Bagel Fat One name, price + heart below, availability only when not in stock. */
export function ProductCard({ product, eager = false, className = '' }: Props) {
  const art = useRef<HTMLSpanElement>(null);
  const [first] = product.images;
  const href = `/products/${product.slug}`;

  return (
    <article className={`peel group relative flex flex-col items-center text-center ${className}`}>
      <div className="grid h-[var(--box-h)] w-full place-items-center [--box-h:150px] sm:[--box-h:190px]">
        <Peel
          src={product.cutout ?? first.src}
          alt={first.alt}
          snug
          eager={eager}
          artRef={art}
          className="w-[min(100%,calc(var(--box-h)*var(--peel-ar,1)))]"
        />
      </div>
      <h3 className="mt-2 font-display text-[1.25rem] leading-tight sm:text-[1.5rem]">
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
        <Price product={product} className="text-base font-bold" />
        <WishlistButton product={product} className="relative z-[2] -mr-2 bg-ivory shadow-sticker hover:bg-butter" />
      </div>
      {product.availability !== 'in-stock' && <AvailabilityTag availability={product.availability} className="mt-1.5" />}
    </article>
  );
}
