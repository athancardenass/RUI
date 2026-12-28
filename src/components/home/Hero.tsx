import { useRef } from 'react';
import { Link } from 'react-router';
import { getProduct } from '../../lib/catalog.ts';
import { formatPrice } from '../../lib/format.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { useLoopControl } from '../motion/useLoopControl.ts';
import { LoopToggle } from '../motion/LoopToggle.tsx';
import { Peel } from '../journal/Peel.tsx';

interface HeroStickerProps {
  slug: string;
  arrive?: number;
  tilt: number;
  corner: [number, number];
  className: string;
  style: React.CSSProperties;
  breathe?: boolean;
  running?: boolean;
}

function HeroSticker({ slug, arrive, tilt, corner, className, style, breathe = false, running = true }: HeroStickerProps) {
  const art = useRef<HTMLSpanElement>(null);
  const product = getProduct(slug);
  if (!product) return null;

  return (
    <Link
      to={`/products/${product.slug}`}
      viewTransition
      draggable={false}
      onClick={() => claimPhotoTransition(art.current, product)}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
      className={`peel pointer-events-auto absolute block ${breathe ? 'breathe' : ''} ${className}`}
      style={{
        ...style,
        ...(breathe ? { animationPlayState: running ? 'running' : 'paused' } : undefined),
      }}
    >
      <Peel
        src={product.cutout ?? product.images[0].src}
        snug
        loose
        eager
        arrive={arrive}
        tilt={tilt}
        corner={corner}
        artRef={art}
        className="w-full"
      />
    </Link>
  );
}

/**
 * Full-bleed butter hero with giant ink RÜI wordmark and four real peelable stickers:
 * Apple Cat & Star Egg as the umlaut over U, Ducky asleep on R, Cat-drated across I.
 */
export function Hero() {
  const box = useRef<HTMLElement>(null);
  const loop = useLoopControl(box);
  const r = loop.reduce;

  return (
    <section
      id="hero"
      ref={box}
      data-desk
      aria-labelledby="hero-title"
      {...loop.bind}
      className="relative h-[72svh] overflow-hidden bg-butter text-ink lg:h-[100svh]"
    >
      <h1 id="hero-title" className="sr-only">
        RÜI stickers
      </h1>

      <div
        className="pointer-events-none absolute left-1/2 top-[43svh] flex -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[58vw] font-normal leading-[0.8] tracking-[-0.01em] sm:text-[52vw] lg:bottom-[-0.13em] lg:top-auto lg:translate-y-0 lg:text-[min(56vw,86svh)]"
      >
        {/* R with Ducky asleep on top — anchored by bottom edge so belly touches R at every width */}
        <span className="relative inline-block">
          <span aria-hidden="true" className="inline-block hero-letter" style={{ animationDelay: '0ms' }}>
            R
          </span>
          <HeroSticker
            slug="ducky-sticker"
            arrive={r ? undefined : 0.82}
            tilt={-2}
            corner={[0.85, -0.4]}
            breathe={!r}
            running={loop.running}
            className="z-20"
            style={{ left: '0.06em', bottom: '0.684em', width: '0.45em' }}
          />
        </span>

        {/* U with Apple Cat & Star Egg as the umlaut dots centered over the two arms */}
        <span className="relative inline-block">
          <span aria-hidden="true" className="inline-block hero-letter" style={{ animationDelay: '110ms' }}>
            U
          </span>
          <HeroSticker
            slug="apple-cat-sticker"
            arrive={r ? undefined : 0.42}
            tilt={-9}
            corner={[0.7, 0.7]}
            className="z-10"
            style={{ left: '0.01em', bottom: '0.705em', width: '0.265em' }}
          />
          <HeroSticker
            slug="star-egg-sticker"
            arrive={r ? undefined : 0.54}
            tilt={8}
            corner={[0.8, 0.6]}
            className="z-10"
            style={{ left: '0.375em', bottom: '0.72em', width: '0.285em' }}
          />
        </span>

        {/* I with Cat-drated lying across */}
        <span className="relative inline-block">
          <span aria-hidden="true" className="inline-block hero-letter" style={{ animationDelay: '220ms' }}>
            I
          </span>
          <HeroSticker
            slug="cat-drated-sticker"
            arrive={r ? undefined : 0.66}
            tilt={-5}
            corner={[0.86, 0.5]}
            className="z-10"
            style={{ left: '-0.25em', bottom: '0.16em', width: '0.5em' }}
          />
        </span>
      </div>

      <LoopToggle held={loop.held} onToggle={loop.toggle} className="absolute bottom-3 right-3 z-20 sm:bottom-5 sm:right-5" />
    </section>
  );
}
