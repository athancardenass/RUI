import { useRef } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/catalog.ts';
import { getProduct } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { Stick } from '../journal/Stick.tsx';
import { Tape } from '../journal/Tape.tsx';

// A hand-placed sheet: stickers sit on one grid, each a degree or two off straight.
const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1'];
// Five pieces on a six-column grid: three small ones, then the two long ones. On a phone the small ones
// pair up, the third sits centered under them and each long one takes a row.
const CELLS = [
  'col-span-3 sm:col-span-2',
  'col-span-3 sm:col-span-2',
  'col-span-4 col-start-2 sm:col-span-2 sm:col-start-auto',
  'col-span-6 sm:col-span-3',
  'col-span-6 sm:col-span-3',
];

function Piece({ product, order, className }: { product: Product; order: number; className: string }) {
  const ref = useRef<HTMLImageElement>(null);
  return (
    <li className={`grid place-items-center ${className}`}>
      <Stick delay={order * 0.08} className="w-full">
        <Link to={`/products/${product.slug}`} viewTransition onClick={() => claimPhotoTransition(ref.current)} aria-label={product.name} className="peel block w-full rounded-card">
          <span className="sticker">
            <img ref={ref} src={product.cutout ?? product.images[0].src} alt="" width={800} height={1000} loading="lazy" decoding="async" className="w-full" />
          </span>
        </Link>
      </Stick>
    </li>
  );
}

/** A journal page carrying the owner's five stickers as die-cut pieces, each one put down as it scrolls into view. */
export function StickerSheet({ slugs, label, className = '' }: { slugs: string[]; label: string; className?: string }) {
  const items = slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
  return (
    <div className={`paper pages relative px-[clamp(1.25rem,6vw,5rem)] pb-[clamp(1.75rem,5vw,4rem)] pt-[clamp(2rem,5vw,4rem)] ${className}`}>
      <Tape print="candy" className="absolute -top-3 right-[12%] h-6 w-28 rotate-2" />
      <ul aria-label={label} className="grid grid-cols-6 gap-x-[clamp(1rem,4vw,3.5rem)] gap-y-[clamp(1.25rem,3.5vw,3rem)]">
        {items.map((p, i) => (
          <Piece key={p.slug} product={p} order={i} className={`${TILTS[i % TILTS.length]} ${CELLS[i % CELLS.length]}`} />
        ))}
      </ul>
    </div>
  );
}
