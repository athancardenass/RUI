import { useCallback, useEffect, useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Product } from '../../types/catalog.ts';
import { isOrderable, products } from '../../lib/catalog.ts';
import { STICKER_TIERS } from '../../data/products.ts';
import { bundleTotals } from '../../lib/bundle.ts';
import { formatPrice } from '../../lib/format.ts';
import { productUrl, type OrderLine } from '../../lib/order.ts';
import { useAnnouncer } from '../../store/announcer.ts';
import { Peel } from '../journal/Peel.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { PLATFORMS, useOrderSlip } from '../order/useOrderSlip.ts';

interface Pick {
  id: number;
  product: Product;
}

interface Flight {
  el: HTMLElement;
  anim: Animation;
  pickId?: number;
}

const MAX_PICKS = 3;
const SLOT_TILTS = [-7, 3, 8] as const;
const SOURCE_TILTS = [-3, 2, -2, 3, -2] as const;

/** Periwinkle Pick 3 band: three slots + five small stickers below, tap/Enter/drag to fill, reserved order actions. */
export function PickThree() {
  const headingId = useId();
  const reduce = useReducedMotion() ?? false;
  const announce = useAnnouncer((s) => s.announce);
  const stickers = useMemo(() => products.filter((p) => isOrderable(p.availability)), []);

  const [picks, setPicks] = useState<Pick[]>([]);
  const [flyingIds, setFlyingIds] = useState<Set<number>>(() => new Set());

  const picksRef = useRef<Pick[]>([]);
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;
  const nextIdRef = useRef(1);

  const slotsZoneRef = useRef<HTMLDivElement>(null);
  const slotBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slotBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const stickerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const messengerRef = useRef<HTMLAnchorElement | null>(null);
  const flightsRef = useRef<Set<Flight>>(new Set());

  const clearFlights = useCallback(() => {
    for (const f of flightsRef.current) {
      f.anim.cancel();
      f.el.remove();
    }
    flightsRef.current.clear();
    setFlyingIds(new Set());
  }, []);

  useEffect(() => {
    if (reduce) clearFlights();
  }, [reduce, clearFlights]);

  useEffect(() => {
    const onVis = () => document.hidden && clearFlights();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', clearFlights, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', clearFlights);
      clearFlights();
    };
  }, [clearFlights]);

  const { lines, totals } = useMemo(() => {
    const grouped = new Map<string, { product: Product; qty: number }>();
    for (const { product } of picks) {
      const existing = grouped.get(product.slug);
      if (existing) existing.qty += 1;
      else grouped.set(product.slug, { product, qty: 1 });
    }
    const origin = typeof window === 'undefined' ? '' : window.location.origin;
    const orderLines: OrderLine[] = [...grouped.values()].map(({ product, qty }) => ({
      name: product.name,
      sku: product.sku,
      qty,
      price: product.price * qty,
      url: productUrl(origin, product.slug),
    }));
    return { lines: orderLines, totals: bundleTotals([...grouped.values()]) };
  }, [picks]);

  const { links, status, copy } = useOrderSlip(lines, 'order', totals);
  const bigPrice = picks.length === 0 ? formatPrice(STICKER_TIERS[MAX_PICKS]) : formatPrice(totals.total);

  function fly(src: string, fromRect: DOMRect, toRect: DOMRect, toDeg: number, pickId?: number) {
    if (reduceRef.current) return;
    const startX = fromRect.left + fromRect.width / 2;
    const startY = fromRect.top + fromRect.height / 2;
    const endX = toRect.left + toRect.width / 2;
    const endY = toRect.top + toRect.height / 2;
    const midY = Math.min(startY, endY) - 56;
    const endScale = fromRect.width ? (toRect.width * 0.85) / fromRect.width : 1;

    const copyEl = new Image();
    copyEl.src = src;
    copyEl.alt = '';
    copyEl.setAttribute('aria-hidden', 'true');
    copyEl.style.cssText = `position:fixed;left:0;top:0;width:${fromRect.width}px;height:${fromRect.height}px;object-fit:contain;pointer-events:none;z-index:60;filter:var(--filter-peel);transform-origin:center center`;

    if (pickId !== undefined) setFlyingIds((prev) => new Set(prev).add(pickId));

    document.body.append(copyEl);
    const anim = copyEl.animate(
      [
        { transform: `translate(${fromRect.left}px, ${fromRect.top}px) scale(1.06) rotate(0deg)` },
        { transform: `translate(${(startX + endX) / 2 - fromRect.width / 2}px, ${midY - fromRect.height / 2}px) scale(${((1.06 + endScale) / 2).toFixed(3)}) rotate(${toDeg * 0.5}deg)`, offset: 0.45 },
        { transform: `translate(${endX - fromRect.width / 2}px, ${endY - fromRect.height / 2}px) scale(${endScale.toFixed(3)}) rotate(${toDeg}deg)` },
      ],
      { duration: 380, easing: 'cubic-bezier(0.32, 0, 0.25, 1)', fill: 'forwards' },
    );

    const flight: Flight = { el: copyEl, anim, pickId };
    flightsRef.current.add(flight);
    const cleanup = () => {
      flightsRef.current.delete(flight);
      copyEl.remove();
      if (pickId !== undefined) {
        setFlyingIds((prev) => {
          if (!prev.has(pickId)) return prev;
          const next = new Set(prev);
          next.delete(pickId);
          return next;
        });
      }
    };
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
  }

  function addPick(product: Product, sourceRect: DOMRect | null, fromKeyboard: boolean) {
    if (picksRef.current.length >= MAX_PICKS) return false;

    const slotIndex = picksRef.current.length;
    const pickId = nextIdRef.current++;
    const nextPicks = [...picksRef.current, { id: pickId, product }];
    picksRef.current = nextPicks;
    setPicks(nextPicks);

    const nextTotal = bundleTotals(nextPicks.map((p) => ({ product: p.product, qty: 1 }))).total;
    announce(`${product.name} picked, ${nextPicks.length} of ${MAX_PICKS}. ${formatPrice(nextTotal)}.`);

    const targetBox = slotBoxRefs.current[slotIndex];
    if (sourceRect && targetBox && !reduceRef.current) {
      fly(product.cutout ?? product.images[0].src, sourceRect, targetBox.getBoundingClientRect(), SLOT_TILTS[slotIndex], pickId);
    }
    if (fromKeyboard && nextPicks.length === MAX_PICKS) {
      requestAnimationFrame(() => messengerRef.current?.focus());
    }
    return true;
  }

  function removePick(pick: Pick) {
    for (const f of [...flightsRef.current]) {
      if (f.pickId === pick.id) f.anim.cancel();
    }
    const slotEl = slotBtnRefs.current[pick.id];
    const fromRect = slotEl?.querySelector<HTMLImageElement>('img')?.getBoundingClientRect() ?? slotEl?.getBoundingClientRect() ?? null;
    const targetBtn = stickerRefs.current[pick.product.slug];
    const toImg = targetBtn?.querySelector<HTMLImageElement>('.peel-pic img') ?? targetBtn?.querySelector<HTMLImageElement>('img');

    const nextPicks = picksRef.current.filter((p) => p.id !== pick.id);
    picksRef.current = nextPicks;
    setPicks(nextPicks);

    if (fromRect && toImg && !reduceRef.current) {
      fly(pick.product.cutout ?? pick.product.images[0].src, fromRect, toImg.getBoundingClientRect(), 0);
    }

    if (nextPicks.length === 0) {
      announce(`${pick.product.name} removed. Pick 3 cleared.`);
    } else {
      const nextTotal = bundleTotals(nextPicks.map((p) => ({ product: p.product, qty: 1 }))).total;
      announce(`${pick.product.name} removed, ${nextPicks.length} of ${MAX_PICKS}. ${formatPrice(nextTotal)}.`);
    }
  }

  function onStickerClick(product: Product, e: MouseEvent<HTMLButtonElement>) {
    const img = e.currentTarget.querySelector<HTMLImageElement>('.peel-pic img') ?? e.currentTarget.querySelector<HTMLImageElement>('img');
    addPick(product, img?.getBoundingClientRect() ?? e.currentTarget.getBoundingClientRect(), e.detail === 0);
  }

  function onStickerDrop(product: Product, clientX: number, clientY: number): boolean {
    if (picksRef.current.length >= MAX_PICKS) return false;
    const zone = slotsZoneRef.current;
    if (!zone) return false;
    const r = zone.getBoundingClientRect();
    const pad = 28;
    const hit = clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad;
    if (!hit) return false;
    const btn = stickerRefs.current[product.slug];
    const img = btn?.querySelector<HTMLImageElement>('.peel-pic img') ?? btn?.querySelector<HTMLImageElement>('img');
    return addPick(product, img?.getBoundingClientRect() ?? null, false);
  }

  if (stickers.length === 0) return null;

  const full = picks.length >= MAX_PICKS;
  const hasPicks = picks.length > 0;

  return (
    <section
      id="pick"
      aria-labelledby={headingId}
      data-liner="periwinkle"
      className="bg-periwinkle text-ink"
    >
      <div className="page py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id={headingId} className="font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.92]">
              Pick 3
              <br />
              <span className="num font-black">{bigPrice}</span>
            </h2>
          </div>

          <div className="lg:col-span-7">
            {/* Three slots */}
            <div ref={slotsZoneRef} role="group" aria-label="Picked stickers" className="grid grid-cols-3 gap-3 sm:gap-5">
              {Array.from({ length: MAX_PICKS }, (_, i) => {
                const pick = picks[i];
                const isFlying = pick ? flyingIds.has(pick.id) : false;
                return (
                  <div
                    key={i}
                    ref={(el) => {
                      slotBoxRefs.current[i] = el;
                    }}
                    className={`relative grid aspect-square place-items-center rounded-2xl sm:aspect-[5/4] ${
                      pick ? '' : 'border-2 border-dashed border-ink/35'
                    }`}
                  >
                    {pick ? (
                      <button
                        ref={(el) => {
                          slotBtnRefs.current[pick.id] = el;
                        }}
                        type="button"
                        onClick={() => removePick(pick)}
                        aria-label={`Remove ${pick.product.name} from slot ${i + 1}`}
                        style={{ opacity: isFlying ? 0 : 1, transform: `rotate(${SLOT_TILTS[i]}deg)` }}
                        className="group grid size-full min-h-11 min-w-11 place-items-center rounded-2xl p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        <img
                          src={pick.product.cutout ?? pick.product.images[0].src}
                          alt=""
                          className="pointer-events-none max-h-full max-w-full object-contain [filter:var(--filter-sticker)] transition-transform duration-150 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5"
                        />
                      </button>
                    ) : (
                      <span aria-hidden="true" className="num text-sm font-bold text-ink/45">
                        {i + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Five small stickers below the slots */}
            <ul aria-label="Stickers to pick" className="mt-6 grid grid-cols-6 items-center gap-2 sm:mt-8 sm:grid-cols-5 sm:gap-4">
              {stickers.map((p, i) => {
                const span = i < 3 ? 'col-span-2 sm:col-span-1' : 'col-span-3 sm:col-span-1';
                return (
                  <li key={p.slug} className={`grid place-items-center ${span} ${full ? 'pointer-events-none' : ''}`}>
                    <button
                      ref={(el) => {
                        stickerRefs.current[p.slug] = el;
                      }}
                      type="button"
                      aria-disabled={full || undefined}
                      aria-label={`Add ${p.name}, ${formatPrice(p.price)}`}
                      onClick={(e) => onStickerClick(p, e)}
                      className={`peel grid min-h-11 min-w-11 w-full max-w-[6.75rem] place-items-center rounded-2xl p-1 transition-opacity duration-200 ${
                        full ? 'cursor-default opacity-50' : ''
                      }`}
                    >
                      <Peel
                        src={p.cutout ?? p.images[0].src}
                        snug
                        eager
                        loose
                        tilt={SOURCE_TILTS[i % SOURCE_TILTS.length]}
                        onDrop={(x, y) => onStickerDrop(p, x, y)}
                        className="w-full"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Order buttons: always in place, dimmed until something is picked, so nothing jumps */}
            <div
              aria-hidden={!hasPicks || undefined}
              inert={!hasPicks ? true : undefined}
              className={`mt-6 sm:mt-8 ${hasPicks ? '' : 'pointer-events-none opacity-40'}`}
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {PLATFORMS.map((p) => {
                  const link = links[p];
                  const Icon = PLATFORM_ICON[p];
                  return (
                    <a
                      key={p}
                      ref={p === 'messenger' ? messengerRef : undefined}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void copy(link)}
                      className={`btn w-full ${p === 'messenger' ? 'btn-primary col-span-2 sm:col-span-1' : ''}`}
                    >
                      <Icon />
                      {PLATFORM_NAME[p]}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  );
                })}
              </div>
              <div className={`mt-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 ${hasPicks ? '' : 'invisible'}`}>
                <button
                  type="button"
                  onClick={() => {
                    clearFlights();
                    picksRef.current = [];
                    setPicks([]);
                    announce('Pick 3 cleared.');
                  }}
                  className="text-link inline-flex min-h-11 items-center"
                >
                  Clear
                </button>
                <p role="status" aria-live="polite" className="sr-only">
                  {status}
                </p>
                {status && (
                  <p aria-hidden="true" className="text-sm font-bold text-ink">
                    {status.replace(/^Copied\.\s*/, '')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
