import { useRef } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/catalog.ts';
import { getProduct } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { Stick } from '../journal/Stick.tsx';
import { Tape } from '../journal/Tape.tsx';

// A hand-placed sheet: stickers sit on one grid, each a degree or two off straight.
const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2'];

function Piece({ product, eager, order, className }: { product: Product; eager: boolean; order: number; className: string }) {
  const ref = useRef<HTMLImageElement>(null);
  return (
    <li className={`grid place-items-center ${className}`}>
      <Stick delay={order * 0.08} className="w-full">
      <Link
        to={`/products/${product.slug}`}
        viewTransition
        onClick={() => claimPhotoTransition(ref.current)}
        aria-label={product.name}
        className="peel block w-full rounded-card"
      >
        {/* The renders carry margin around the object; the sticker is set larger than its cell to fill it. */}
        <span className="sticker scale-[1.32]">
          <img
            ref={ref}
            src={product.cutout ?? product.images[0].src}
            alt=""
            width={800}
            height={1000}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            className="w-full"
          />
        </span>
      </Link>
      </Stick>
    </li>
  );
}

interface Props {
  /** Product slugs, in reading order. With `lead`, the first is set large. */
  slugs: string[];
  /** Accessible name for the set, e.g. "A few pieces from the shop". */
  label: string;
  /** The first piece takes a wide column over two rows. */
  lead?: boolean;
  /** The first screen's sheet: its first pieces load at once. */
  eager?: boolean;
  /** Grid columns for the pieces (Tailwind classes). */
  columns?: string;
  className?: string;
}

/** The RÜI header printed across the top of a sheet (hidden on small phones, where the pieces need the room). */
export function SheetHeader() {
  return (
    <p aria-hidden="true" className="hidden items-baseline justify-between gap-4 border-b border-dashed border-cut pb-3 sm:flex">
      <span className="font-display text-xl font-semibold">RÜI</span>
      <span className="font-hand text-lg">Peel a piece to open it</span>
    </p>
  );
}

/** A journal page carrying real products as die-cut pieces, each one put down as it scrolls into view. */
export function StickerSheet({ slugs, label, lead = false, eager = false, columns = 'grid-cols-3', className = '' }: Props) {
  const items = slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
  return (
    <div className={`paper pages relative px-[6%] pb-[7%] pt-1 sm:pt-6 ${className}`}>
      <Tape print="candy" className="absolute -top-3 right-[12%] h-6 w-28 rotate-2" />
      <SheetHeader />
      <ul aria-label={label} className={`mt-[6%] grid gap-x-[6%] gap-y-[7%] ${columns}`}>
        {items.map((p, i) => (
          <Piece
            key={p.slug}
            product={p}
            eager={eager && i < 3}
            order={i}
            className={`${TILTS[i % TILTS.length]} ${lead && i === 0 ? 'row-span-2' : ''}`}
          />
        ))}
      </ul>
    </div>
  );
}
