import { Heart } from 'lucide-react';
import { m } from 'motion/react';
import type { MouseEvent } from 'react';
import type { Product } from '../../types/catalog.ts';
import { useWishlist } from '../../store/wishlist.ts';
import { useAnnouncer } from '../../store/announcer.ts';
import { flyToHeart } from '../../lib/fly.ts';

interface Props {
  product: Product;
  className?: string;
}

export function WishlistButton({ product, className = '' }: Props) {
  const saved = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const announce = useAnnouncer((s) => s.announce);

  function onClick(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    const now = toggle(product.slug);
    if (now) flyToHeart(e.currentTarget, product.cutout);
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
