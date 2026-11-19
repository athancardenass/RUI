import { Heart } from 'lucide-react';
import { m } from 'motion/react';
import type { MouseEvent } from 'react';
import type { Product } from '../../types/catalog.ts';
import { useWishlist } from '../../store/wishlist.ts';
import { useAnnouncer } from '../../store/announcer.ts';

interface Props {
  product: Product;
  /** `icon` sits on a product photo; `full` is a labelled button. */
  look?: 'icon' | 'full';
  className?: string;
}

export function WishlistButton({ product, look = 'icon', className = '' }: Props) {
  const saved = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const announce = useAnnouncer((s) => s.announce);

  function onClick(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const now = toggle(product.slug);
    announce(now ? `${product.name} saved to your wishlist.` : `${product.name} removed from your wishlist.`);
  }

  const heart = (
    <m.span
      aria-hidden="true"
      className="inline-grid"
      initial={false}
      animate={saved ? { scale: [1, 1.28, 1] } : { scale: 1 }}
      transition={{ duration: 0.36, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <Heart size={20} strokeWidth={2} fill={saved ? 'currentColor' : 'none'} className={saved ? 'text-ink' : ''} />
    </m.span>
  );

  if (look === 'full') {
    return (
      <button type="button" aria-pressed={saved} onClick={onClick} className={`btn ${className}`}>
        {heart}
        {saved ? 'Saved to wishlist' : 'Save to wishlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={onClick}
      className={`grid size-11 place-items-center rounded-full bg-ivory text-ink shadow-sticker transition-[translate,background-color] duration-200 hover:bg-butter active:translate-y-px ${className}`}
    >
      {heart}
    </button>
  );
}
