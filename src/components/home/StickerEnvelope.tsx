import { useCallback, useEffect, useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocation } from 'react-router';
import { useReducedMotion } from 'motion/react';
import type { Product } from '../../types/catalog.ts';
import { isOrderable, products } from '../../lib/catalog.ts';
import { bundleTotals } from '../../lib/bundle.ts';
import { formatPrice } from '../../lib/format.ts';
import { productUrl, type OrderLine } from '../../lib/order.ts';
import { useAnnouncer } from '../../store/announcer.ts';
import { Peel } from '../journal/Peel.tsx';
import { Tape } from '../journal/Tape.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { PLATFORMS, useOrderSlip } from '../order/useOrderSlip.ts';

type Phase = 'picking' | 'sealing' | 'sealed' | 'opening';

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
// Keep the 3 compact designs before the 2 wide horizontal designs so 3 + 2 packs cleanly on phones.
const WIDE_SLUGS = new Set(['cat-drated-sticker', 'ducky-sticker']);
const STICKER_TILTS = [-4, 3, -2, 4, -3];

// Slot center (left %, top %, rotation deg) relative to the 7:5 envelope body.
// Anchoring by center places half of each sticker peeking above the dipped pocket rim regardless of aspect ratio.
const SLOTS: Record<number, readonly [number, number, number][]> = {
  1: [[50, 3, -3]],
  2: [
    [37, 2, -8],
    [63, 2, 7],
  ],
  3: [
    [28, 3, -11],
    [50, 0, 1],
    [72, 3, 11],
  ],
};

function slotLayout(index: number, count: number): [number, number, number] {
  const row = SLOTS[Math.min(3, Math.max(1, count))];
  return row[Math.min(index, row.length - 1)];
}

/**
 * The signature sticker envelope: pick up to three single stickers (tap, click, keyboard or drag onto the
 * envelope), watch them drop into the open periwinkle pocket, and watch the letter write and seal itself.
 */
export function StickerEnvelope() {
  const headingId = useId();
  const stampMaskId = useId().replace(/:/g, '');
  const { hash } = useLocation();
  const reduce = useReducedMotion() ?? false;
  const announce = useAnnouncer((s) => s.announce);

  const stickers = useMemo(() => {
    const eligible = products.filter((p) => p.category === 'stickers' && isOrderable(p.availability) && !p.sample);
    return [...eligible.filter((p) => !WIDE_SLUGS.has(p.slug)), ...eligible.filter((p) => WIDE_SLUGS.has(p.slug))];
  }, []);

  const [picks, setPicks] = useState<Pick[]>([]);
  const [phase, setPhase] = useState<Phase>('picking');
  const [flyingIds, setFlyingIds] = useState<Set<number>>(() => new Set());
  const [flapOver, setFlapOver] = useState(false);
  const [flapAngle, setFlapAngle] = useState(0);
  const [tucked, setTucked] = useState(false);
  const [washiOpen, setWashiOpen] = useState(false);
  const [inkStamp, setInkStamp] = useState(false);
  const [pocketSquash, setPocketSquash] = useState(false);
  const [envelopeRock, setEnvelopeRock] = useState(false);

  // Synchronous state refs prevent rapid taps / concurrent drops from racing React renders.
  const picksRef = useRef<Pick[]>([]);
  const phaseRef = useRef<Phase>('picking');
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;
  const nextIdRef = useRef(1);
  const keyboardSealRef = useRef(false);

  const sectionRef = useRef<HTMLElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const stickerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const firstStickerRef = useRef<HTMLButtonElement | null>(null);
  const messengerRef = useRef<HTMLAnchorElement | null>(null);
  const slotRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const flightsRef = useRef<Set<Flight>>(new Set());
  const seqTimersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    seqTimersRef.current.forEach((t) => window.clearTimeout(t));
    seqTimersRef.current = [];
  }, []);

  const clearFlights = useCallback(() => {
    for (const f of flightsRef.current) {
      f.anim.cancel();
      f.el.remove();
    }
    flightsRef.current.clear();
    setFlyingIds(new Set());
  }, []);

  // Scroll cleanly below the sticky header when arriving at /#envelope.
  useEffect(() => {
    if (hash !== '#envelope') return;
    const t = window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [hash, reduce]);

  // Build grouped OrderLines + bundle totals for useOrderSlip.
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
    const bundle = bundleTotals([...grouped.values()]);
    return { lines: orderLines, totals: bundle };
  }, [picks]);

  const { links, status, copy } = useOrderSlip(lines, 'order', totals);
  const stampLabel = picks.length > 1 ? `${picks.length} for ${formatPrice(totals.total)}` : formatPrice(totals.total);

  const snapSealed = useCallback(() => {
    clearTimers();
    clearFlights();
    phaseRef.current = 'sealed';
    setPhase('sealed');
    setTucked(true);
    setFlapAngle(-180);
    setFlapOver(true);
    setWashiOpen(true);
    setInkStamp(true);
    setPocketSquash(false);
    setEnvelopeRock(false);
  }, [clearFlights, clearTimers]);

  const snapPicking = useCallback(() => {
    clearTimers();
    clearFlights();
    phaseRef.current = 'picking';
    setPhase('picking');
    setTucked(false);
    setFlapAngle(0);
    setFlapOver(false);
    setWashiOpen(false);
    setInkStamp(false);
    setPocketSquash(false);
    setEnvelopeRock(false);
  }, [clearFlights, clearTimers]);

  const startSeal = useCallback(
    (count: number, totalAmount: number) => {
      clearTimers();
      setPocketSquash(false);
      if (reduceRef.current) {
        snapSealed();
        announce(`Envelope sealed. ${count > 1 ? `${count} for ${formatPrice(totalAmount)}` : formatPrice(totalAmount)}.`);
        return;
      }

      phaseRef.current = 'sealing';
      setPhase('sealing');

      // 1. Stickers slide fully down inside (0 -> 350ms).
      setTucked(true);

      // 2. Flap folds over its top edge in 3D (240ms -> 840ms), flipping z-index at -90deg (540ms).
      seqTimersRef.current.push(window.setTimeout(() => setFlapAngle(-180), 240));
      seqTimersRef.current.push(window.setTimeout(() => setFlapOver(true), 540));

      // 3. Washi unrolls across the closed flap's tip (800ms -> 1220ms).
      seqTimersRef.current.push(window.setTimeout(() => setWashiOpen(true), 800));

      // 4. Ink stamp lands at -8deg and envelope rocks slightly (1160ms -> 1580ms).
      seqTimersRef.current.push(
        window.setTimeout(() => {
          setInkStamp(true);
          setEnvelopeRock(true);
        }, 1160),
      );
      seqTimersRef.current.push(window.setTimeout(() => setEnvelopeRock(false), 1540));

      // 5. Sealed (~1.6s total).
      seqTimersRef.current.push(
        window.setTimeout(() => {
          phaseRef.current = 'sealed';
          setPhase('sealed');
          announce(`Envelope sealed. ${count > 1 ? `${count} for ${formatPrice(totalAmount)}` : formatPrice(totalAmount)}.`);
        }, 1600),
      );
    },
    [announce, clearTimers, snapSealed],
  );

  const playOpen = useCallback(() => {
    if (phaseRef.current !== 'sealed') return;
    clearTimers();
    clearFlights();

    if (reduceRef.current) {
      snapPicking();
      announce('Envelope opened.');
      requestAnimationFrame(() => firstStickerRef.current?.focus({ preventScroll: true }));
      return;
    }

    phaseRef.current = 'opening';
    setPhase('opening');
    setInkStamp(false);
    setWashiOpen(false);

    seqTimersRef.current.push(window.setTimeout(() => setFlapAngle(0), 140));
    seqTimersRef.current.push(window.setTimeout(() => setFlapOver(false), 440));
    seqTimersRef.current.push(window.setTimeout(() => setTucked(false), 580));
    seqTimersRef.current.push(
      window.setTimeout(() => {
        phaseRef.current = 'picking';
        setPhase('picking');
        announce('Envelope opened.');
        firstStickerRef.current?.focus({ preventScroll: true });
      }, 960),
    );
  }, [announce, clearFlights, clearTimers, snapPicking]);

  // Move focus to Messenger after a keyboard-started seal finishes.
  useEffect(() => {
    if (phase === 'sealed' && keyboardSealRef.current) {
      keyboardSealRef.current = false;
      requestAnimationFrame(() => messengerRef.current?.focus());
    }
  }, [phase]);

  // Reduced-motion flips, tab hidden, resize, and unmount cleanup: state stays truth, animations never strand.
  useEffect(() => {
    if (!reduce) return;
    if (phaseRef.current === 'sealing') snapSealed();
    else if (phaseRef.current === 'opening') snapPicking();
    else clearFlights();
  }, [reduce, clearFlights, snapPicking, snapSealed]);

  useEffect(() => {
    const onVis = () => {
      if (!document.hidden) return;
      clearFlights();
      if (phaseRef.current === 'sealing') snapSealed();
      else if (phaseRef.current === 'opening') snapPicking();
    };
    // Phones fire resize when the address bar hides: a third sticker still in the air must not lose its seal.
    const onResize = () => (phaseRef.current === 'sealing' && flightsRef.current.size ? snapSealed() : clearFlights());
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      clearTimers();
      clearFlights();
    };
  }, [clearFlights, clearTimers, snapPicking, snapSealed]);

  function launchPickFlight(pickId: number, product: Product, sourceRect: DOMRect, slotIndex: number, totalCount: number, sealOnLand: boolean, sealTotal: number) {
    const env = envelopeRef.current;
    if (!env || reduceRef.current) {
      if (sealOnLand) startSeal(totalCount, sealTotal);
      return;
    }

    const envRect = env.getBoundingClientRect();
    const [leftPct, topPct, tilt] = slotLayout(slotIndex, totalCount);
    const targetW = envRect.width * 0.34;
    const endX = envRect.left + (leftPct / 100) * envRect.width;
    const endY = envRect.top + (topPct / 100) * envRect.height;
    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const midX = (startX + endX) / 2;
    const midY = Math.min(startY, endY) - 64;

    const copyEl = new Image();
    copyEl.src = product.cutout ?? product.images[0].src;
    copyEl.alt = '';
    copyEl.setAttribute('aria-hidden', 'true');
    copyEl.style.cssText = `position:fixed;left:0;top:0;width:${sourceRect.width}px;height:${sourceRect.height}px;object-fit:contain;pointer-events:none;z-index:60;filter:var(--filter-peel);transform-origin:center center`;

    setFlyingIds((prev) => new Set(prev).add(pickId));

    const endScale = sourceRect.width ? targetW / sourceRect.width : 1;
    const dxMid = midX - startX;
    const dyMid = midY - startY;

    const frames: Keyframe[] = [
      { transform: `translate(${sourceRect.left}px, ${sourceRect.top}px) scale(1.06) rotate(0deg)` },
      { transform: `translate(${sourceRect.left + dxMid}px, ${sourceRect.top + dyMid}px) scale(${((1.06 + endScale) / 2).toFixed(3)}) rotate(${tilt * 0.5}deg)`, offset: 0.45 },
      { transform: `translate(${endX - sourceRect.width / 2}px, ${endY - sourceRect.height / 2}px) scale(${endScale.toFixed(3)}) rotate(${tilt}deg)` },
    ];

    document.body.append(copyEl);
    const anim = copyEl.animate(frames, { duration: 460, easing: 'cubic-bezier(0.32, 0, 0.25, 1)', fill: 'forwards' });
    const flight: Flight = { el: copyEl, anim, pickId };
    flightsRef.current.add(flight);

    const finish = (cancelled: boolean) => {
      flightsRef.current.delete(flight);
      copyEl.remove();
      setFlyingIds((prev) => {
        if (!prev.has(pickId)) return prev;
        const next = new Set(prev);
        next.delete(pickId);
        return next;
      });
      if (cancelled) return;
      setPocketSquash(true);
      seqTimersRef.current.push(window.setTimeout(() => setPocketSquash(false), 240));
      if (sealOnLand) {
        seqTimersRef.current.push(window.setTimeout(() => startSeal(totalCount, sealTotal), 150));
      }
    };

    anim.onfinish = () => finish(false);
    anim.oncancel = () => finish(true);
  }

  function launchReturnFlight(product: Product, fromRect: DOMRect) {
    const targetBtn = stickerRefs.current[product.slug];
    const targetImg = targetBtn?.querySelector<HTMLImageElement>('.peel-pic img') ?? targetBtn?.querySelector<HTMLImageElement>('img');
    if (!targetImg || reduceRef.current) return;

    const toRect = targetImg.getBoundingClientRect();
    const startX = fromRect.left + fromRect.width / 2;
    const startY = fromRect.top + fromRect.height / 2;
    const endX = toRect.left + toRect.width / 2;
    const endY = toRect.top + toRect.height / 2;
    const midY = Math.min(startY, endY) - 52;
    const endScale = fromRect.width ? toRect.width / fromRect.width : 1;

    const copyEl = new Image();
    copyEl.src = product.cutout ?? product.images[0].src;
    copyEl.alt = '';
    copyEl.setAttribute('aria-hidden', 'true');
    copyEl.style.cssText = `position:fixed;left:0;top:0;width:${fromRect.width}px;height:${fromRect.height}px;object-fit:contain;pointer-events:none;z-index:60;filter:var(--filter-peel);transform-origin:center center`;

    document.body.append(copyEl);
    const anim = copyEl.animate(
      [
        { transform: `translate(${fromRect.left}px, ${fromRect.top}px) scale(1)` },
        { transform: `translate(${(startX + endX) / 2 - fromRect.width / 2}px, ${midY - fromRect.height / 2}px) scale(${((1 + endScale) / 2).toFixed(3)})`, offset: 0.45 },
        { transform: `translate(${endX - fromRect.width / 2}px, ${endY - fromRect.height / 2}px) scale(${endScale.toFixed(3)})` },
      ],
      { duration: 400, easing: 'cubic-bezier(0.32, 0, 0.25, 1)', fill: 'forwards' },
    );
    const flight: Flight = { el: copyEl, anim };
    flightsRef.current.add(flight);
    const cleanup = () => {
      flightsRef.current.delete(flight);
      copyEl.remove();
    };
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
  }

  function addPick(product: Product, sourceRect: DOMRect | null, fromKeyboard: boolean) {
    if (phaseRef.current !== 'picking' || picksRef.current.length >= MAX_PICKS) return false;

    const pickId = nextIdRef.current++;
    const nextPicks = [...picksRef.current, { id: pickId, product }];
    picksRef.current = nextPicks;
    setPicks(nextPicks);

    const nextTotal = bundleTotals(nextPicks.map((p) => ({ product: p.product, qty: 1 }))).total;
    const isThird = nextPicks.length === MAX_PICKS;
    if (isThird) {
      phaseRef.current = 'sealing';
      setPhase('sealing');
      if (fromKeyboard) keyboardSealRef.current = true;
    }

    announce(`${product.name} added, ${nextPicks.length} of ${MAX_PICKS}. ${formatPrice(nextTotal)}.`);

    if (sourceRect && !reduceRef.current) {
      launchPickFlight(pickId, product, sourceRect, nextPicks.length - 1, nextPicks.length, isThird, nextTotal);
    } else if (isThird) {
      startSeal(nextPicks.length, nextTotal);
    }
    return true;
  }

  function removePick(pick: Pick) {
    if (phaseRef.current !== 'picking') return;
    // Cancel any in-flight clone for this specific pick before removing it.
    for (const f of [...flightsRef.current]) {
      if (f.pickId === pick.id) f.anim.cancel();
    }
    const slotEl = slotRefs.current[pick.id];
    const fromRect = slotEl?.querySelector<HTMLImageElement>('img')?.getBoundingClientRect() ?? slotEl?.getBoundingClientRect() ?? null;

    const nextPicks = picksRef.current.filter((p) => p.id !== pick.id);
    picksRef.current = nextPicks;
    setPicks(nextPicks);

    if (fromRect) launchReturnFlight(pick.product, fromRect);
    if (nextPicks.length === 0) {
      announce(`${pick.product.name} removed. Envelope empty.`);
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
    if (phaseRef.current !== 'picking' || picksRef.current.length >= MAX_PICKS) return false;
    const env = envelopeRef.current;
    if (!env) return false;
    const r = env.getBoundingClientRect();
    // Include the open flap mouth above the body as part of the drop target.
    const padX = 24;
    const hit = clientX >= r.left - padX && clientX <= r.right + padX && clientY >= r.top - r.height * 0.48 && clientY <= r.bottom + 20;
    if (!hit) return false;
    const btn = stickerRefs.current[product.slug];
    const img = btn?.querySelector<HTMLImageElement>('.peel-pic img') ?? btn?.querySelector<HTMLImageElement>('img');
    return addPick(product, img?.getBoundingClientRect() ?? null, false);
  }

  function onOrderEarlyClick(e: MouseEvent<HTMLButtonElement>) {
    if (phaseRef.current !== 'picking' || picksRef.current.length === 0) return;
    clearFlights();
    if (e.detail === 0) keyboardSealRef.current = true;
    startSeal(picksRef.current.length, totals.total);
  }

  if (stickers.length < MAX_PICKS) return null;

  const isOpenable = phase === 'sealed';
  // Also with three inside, after Open: the letter can be sealed again as it is.
  const showOrderEarly = phase === 'picking' && picks.length > 0;
  const slotsInteractive = phase === 'picking';

  return (
    <section ref={sectionRef} id="envelope" aria-labelledby={headingId} data-desk className="page mt-[var(--spacing-section)] scroll-mt-24">
      <h2 id={headingId} className="text-section">
        Pick three
      </h2>

      <div className="paper pages relative mt-5 px-4 pb-4 pt-4 sm:mt-8 sm:px-[clamp(1.25rem,4vw,3.5rem)] sm:py-[clamp(2rem,4vw,3.25rem)]">
        <Tape print="dots" className="absolute -top-3 left-8 h-6 w-24 -rotate-3 sm:left-14 sm:w-28" />

        <div className="flex flex-col gap-3 sm:gap-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Envelope stage: first on phones, right column from lg. */}
          <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6">
            <div className="w-full max-w-[18.75rem] pt-[25%] sm:max-w-[25.5rem] sm:pt-[27%]">
              <div
                ref={envelopeRef}
                className={`relative aspect-[7/5] w-full [perspective:1100px] transition-transform duration-300 ease-[var(--ease-out)] ${
                  envelopeRock ? '-rotate-4' : '-rotate-2'
                }`}
              >
                {/* 1. Pointed 3D flap: hinged along the envelope's top edge. Behind stickers when open (z-2); flips over front pocket when closing (z-25). */}
                <div
                  aria-hidden="true"
                  style={{
                    zIndex: flapOver ? 25 : 2,
                    transform: `rotateX(${flapAngle}deg)`,
                    transformOrigin: '50% 100%',
                    transformStyle: 'preserve-3d',
                    transition: reduce ? 'none' : 'transform 600ms cubic-bezier(0.55, 0.05, 0.35, 1)',
                  }}
                  className="pointer-events-none absolute bottom-full left-0 right-0 h-[44%]"
                >
                  {/* Liner face (butter inside periwinkle margin, facing viewer when open). */}
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <svg viewBox="0 0 350 110" preserveAspectRatio="none" className="size-full overflow-visible drop-shadow-[0_1px_2px_rgb(34_41_58/0.16)]">
                      <defs>
                        <linearGradient id={`${stampMaskId}-liner-shade`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--color-ivory)" stopOpacity="0.16" />
                          <stop offset="75%" stopColor="var(--color-ink)" stopOpacity="0" />
                          <stop offset="100%" stopColor="var(--color-ink)" stopOpacity="0.14" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 1,110 L 1,102 Q 3,90 17,80 L 156,10 Q 175,1 194,10 L 333,80 Q 347,90 349,102 L 349,110 Z"
                        fill="var(--color-periwinkle)"
                      />
                      <path d="M 15,110 L 160,20 Q 175,12 190,20 L 335,110 Z" fill="var(--color-butter)" />
                      <path
                        d="M 1,110 L 1,102 Q 3,90 17,80 L 156,10 Q 175,1 194,10 L 333,80 Q 347,90 349,102 L 349,110 Z"
                        fill={`url(#${stampMaskId}-liner-shade)`}
                      />
                      {/* Stroke outer edges only so the butter liner flows seamlessly across the open hinge. */}
                      <path
                        d="M 1,110 L 1,102 Q 3,90 17,80 L 156,10 Q 175,1 194,10 L 333,80 Q 347,90 349,102 L 349,110"
                        fill="none"
                        stroke="var(--color-ivory)"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      <line x1="2" y1="109.5" x2="348" y2="109.5" stroke="var(--color-ink)" strokeOpacity="0.14" strokeWidth="1" />
                    </svg>
                    {/* Darkens gently as the liner turns away from the light during close. */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-ink transition-opacity duration-300"
                      style={{
                        opacity: flapAngle < -90 ? 0.22 : 0,
                        clipPath: 'polygon(0 100%, 4% 76%, 50% 4%, 96% 76%, 100% 100%)',
                      }}
                    />
                  </div>

                  {/* Outside face (periwinkle paper with 2px ivory edge, facing viewer once folded down). */}
                  <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: 'rotateX(180deg)' }}>
                    <svg viewBox="0 0 350 110" preserveAspectRatio="none" className="size-full overflow-visible drop-shadow-[0_6px_8px_rgb(34_41_58/0.22)]">
                      <defs>
                        <linearGradient id={`${stampMaskId}-out-shade`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="color-mix(in oklab, var(--color-periwinkle) 90%, var(--color-ivory))" />
                          <stop offset="60%" stopColor="var(--color-periwinkle)" />
                          <stop offset="100%" stopColor="color-mix(in oklab, var(--color-periwinkle) 86%, var(--color-ink))" />
                        </linearGradient>
                      </defs>
                      {/* Drawn pointing down in local coords so rotateX(180deg) + flap rotateX(-180deg) places tip down over front pocket. */}
                      <path
                        d="M 1,0 L 1,8 Q 3,20 17,30 L 156,100 Q 175,109 194,100 L 333,30 Q 347,20 349,8 L 349,0 Z"
                        fill={`url(#${stampMaskId}-out-shade)`}
                        stroke="var(--color-ivory)"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      <path d="M 14,5 L 160,90 Q 175,98 190,90 L 336,5" fill="none" stroke="var(--color-ivory)" strokeOpacity="0.35" strokeWidth="1" />
                    </svg>
                  </div>
                </div>

                {/* 2. Envelope back wall & recessed butter interior. */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-[1] overflow-hidden rounded-[14px] border-2 border-t-0 border-ivory bg-periwinkle shadow-[0_2px_3px_rgb(34_41_58/0.14),0_16px_26px_-14px_rgb(34_41_58/0.38)]"
                >
                  <div className="absolute inset-x-3 top-0 bottom-[28%] rounded-b-lg bg-butter shadow-[inset_0_10px_16px_-8px_rgb(34_41_58/0.24)]" />
                </div>

                {/* 3. Stickers tucked behind the front pocket; half peeks out when open, tray slides down inside on seal. */}
                <div className="absolute inset-0 z-[10]" style={{ clipPath: 'inset(-130% 3px 3px 3px round 0 0 12px 12px)' }}>
                  <div
                    className="relative size-full"
                    style={{
                      transform: tucked ? 'translateY(56%)' : 'translateY(0%)',
                      opacity: tucked ? 0 : 1,
                      transition: reduce
                        ? 'none'
                        : 'transform 350ms cubic-bezier(0.45, 0, 0.35, 1), opacity 180ms linear 170ms',
                    }}
                  >
                    {picks.map((pick, i) => {
                      const [leftPct, topPct, tilt] = slotLayout(i, picks.length);
                      const isFlying = flyingIds.has(pick.id);
                      return (
                        <button
                          key={pick.id}
                          ref={(el) => {
                            slotRefs.current[pick.id] = el;
                          }}
                          type="button"
                          disabled={!slotsInteractive}
                          tabIndex={slotsInteractive ? 0 : -1}
                          aria-hidden={!slotsInteractive ? true : undefined}
                          aria-label={`Take out ${pick.product.name}`}
                          onClick={() => removePick(pick)}
                          style={{
                            left: `${leftPct}%`,
                            top: `${topPct}%`,
                            width: '34%',
                            transform: `translate(-50%, -50%) rotate(${tilt}deg)`,
                            opacity: isFlying ? 0 : 1,
                            transition: reduce ? 'none' : 'left 260ms var(--ease-out), top 260ms var(--ease-out), transform 260ms var(--ease-out)',
                          }}
                          className="group absolute min-h-11 min-w-11 origin-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          <img
                            src={pick.product.cutout ?? pick.product.images[0].src}
                            alt=""
                            className="pointer-events-none block w-full [filter:var(--filter-sticker)] transition-transform duration-150 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Front pocket in front of contents: dipped curved mouth, side fold seams, peach postage stamp & address. */}
                <div
                  style={{
                    transform: pocketSquash ? 'scaleY(0.955) translateY(2px)' : 'scaleY(1) translateY(0)',
                    transformOrigin: '50% 100%',
                    transition: reduce ? 'none' : 'transform 220ms var(--ease-out)',
                  }}
                  className="pointer-events-none absolute inset-0 z-[20]"
                >
                  <svg viewBox="0 0 350 250" preserveAspectRatio="none" aria-hidden="true" className="size-full overflow-visible">
                    <defs>
                      <linearGradient id={`${stampMaskId}-front-shade`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="color-mix(in oklab, var(--color-periwinkle) 90%, var(--color-ivory))" />
                        <stop offset="48%" stopColor="var(--color-periwinkle)" />
                        <stop offset="100%" stopColor="color-mix(in oklab, var(--color-periwinkle) 88%, var(--color-ink))" />
                      </linearGradient>
                      {/* Perforated stamp mask: 5 semicircles along top/bottom, 6 along left/right. */}
                      <mask id={`${stampMaskId}-perf`}>
                        <rect width="58" height="68" rx="2" fill="white" />
                        {[9, 19, 29, 39, 49].map((cx) => (
                          <g key={`tb-${cx}`}>
                            <circle cx={cx} cy="0" r="3" fill="black" />
                            <circle cx={cx} cy="68" r="3" fill="black" />
                          </g>
                        ))}
                        {[9, 19, 29, 39, 49, 59].map((cy) => (
                          <g key={`lr-${cy}`}>
                            <circle cx="0" cy={cy} r="3" fill="black" />
                            <circle cx="58" cy={cy} r="3" fill="black" />
                          </g>
                        ))}
                      </mask>
                    </defs>

                    {/* Pocket body meets hinge flush at corners with a tailored center thumb-dip opening. */}
                    <path
                      d="M 1,1 L 78,1 Q 112,1 138,25 Q 175,52 212,25 Q 238,1 272,1 L 349,1 L 349,236 Q 349,249 336,249 L 14,249 Q 1,249 1,236 Z"
                      fill={`url(#${stampMaskId}-front-shade)`}
                      stroke="var(--color-ivory)"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    {/* Folded side gusset seams & rim highlight so the pocket reads as folded paper without crossing the address. */}
                    <path d="M 14,1 L 14,247" fill="none" stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="1" />
                    <path d="M 15.5,1 L 15.5,247" fill="none" stroke="var(--color-ivory)" strokeOpacity="0.2" strokeWidth="1" />
                    <path d="M 336,1 L 336,247" fill="none" stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="1" />
                    <path d="M 334.5,1 L 334.5,247" fill="none" stroke="var(--color-ivory)" strokeOpacity="0.2" strokeWidth="1" />
                    <path
                      d="M 78,3 Q 112,3 138,27 Q 175,54 212,27 Q 238,3 272,3"
                      fill="none"
                      stroke="var(--color-ivory)"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Peach perforated postage stamp at top right of the front, clear below the closed flap edge. */}
                  <div
                    key={picks.length}
                    style={picks.length > 0 && !reduce ? { animation: 'stamp 380ms var(--ease-out)' } : undefined}
                    className="absolute right-[6.5%] top-[22%] w-[16%]"
                  >
                    <div className="relative aspect-[58/68] w-full drop-shadow-[0_1px_2px_rgb(34_41_58/0.2)]">
                      <svg viewBox="0 0 58 68" aria-hidden="true" className="size-full">
                        <g mask={`url(#${stampMaskId}-perf)`}>
                          <rect width="58" height="68" fill="var(--color-peach)" />
                          <rect x="6" y="6" width="46" height="56" fill="none" stroke="var(--color-ivory)" strokeWidth="1.6" />
                        </g>
                      </svg>
                      {picks.length > 0 && (
                        <span className="num absolute inset-0 grid place-items-center text-[clamp(0.75rem,2.4vw,0.9375rem)] font-semibold text-ink">
                          {formatPrice(totals.total)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Written address on the envelope front in Shantell Sans (full ink on periwinkle). */}
                  <div className="absolute bottom-[13%] left-[9%] right-[32%] text-ink">
                    <p className="inline-block border-b border-ink/25 pr-3 font-hand text-[clamp(1rem,3vw,1.375rem)] leading-snug">To RÜI</p>
                  </div>
                </div>

                {/* 5. Washi strip across the closed flap's tip (z-28), keeping torn ends on inner span. */}
                <div aria-hidden="true" className="tape-strip pointer-events-none absolute left-1/2 top-[39%] z-[28] h-[10.5%] w-[34%] -translate-x-1/2 -rotate-2">
                  <span
                    className="block size-full"
                    style={{
                      clipPath: washiOpen ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                      transition: reduce ? 'none' : 'clip-path 420ms var(--ease-in-out)',
                    }}
                  >
                    <span className="tape tape-candy" />
                  </span>
                </div>

                {/* 6. Ink stamp landing at -8deg once sealed (z-30). */}
                {inkStamp && (
                  <span
                    aria-hidden="true"
                    className="stamp-ink num pointer-events-none absolute bottom-[13%] right-[6.5%] z-[30] px-2.5 py-1 text-[clamp(0.875rem,2.5vw,1.125rem)]"
                  >
                    {stampLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Quiet link that seals what is inside; its row is always kept, so nothing jumps. */}
            <div className="mt-1 h-11">
              {showOrderEarly && (
                <button type="button" onClick={onOrderEarlyClick} className="text-link inline-flex min-h-11 items-center px-2">
                  Order {picks.length}
                </button>
              )}
            </div>
          </div>

          {/* The stickers and, once sealed, the order buttons share one cell: the page keeps its height. */}
          <div className="order-2 grid items-center [&>*]:[grid-area:1/1] lg:order-1 lg:col-span-6">

            {/* Sealed actions: Messenger (ink primary), Instagram & Facebook, plus Open text link. */}
            {isOpenable && (
              <div className="z-[1] w-full max-w-[25.5rem] justify-self-center">
                <ul className="grid grid-cols-2 gap-2.5">
                  {PLATFORMS.map((p) => {
                    const link = links[p];
                    const Icon = PLATFORM_ICON[p];
                    return (
                      <li key={p} className={p === 'messenger' ? 'col-span-2' : ''}>
                        <a
                          ref={p === 'messenger' ? messengerRef : undefined}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => void copy(link)}
                          className={`btn w-full ${p === 'messenger' ? 'btn-primary' : 'max-[22rem]:px-2'}`}
                        >
                          <Icon />
                          {PLATFORM_NAME[p]}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <button type="button" onClick={playOpen} className="text-link inline-flex min-h-11 items-center px-1">
                    Open
                  </button>
                  <p role="status" aria-live="polite" className="sr-only">
                    {status}
                  </p>
                  {status && (
                    <p aria-hidden="true" className="text-sm font-semibold text-ink">
                      {status.replace(/^Copied\.\s*/, '')}
                    </p>
                  )}
                </div>
              </div>
            )}

          {/* Loose real stickers: 3 + 2 compact arrangement below envelope on phones, left column from lg. */}
          <ul
            aria-label="Stickers to pick"
            className={`grid grid-cols-6 items-center gap-x-2.5 gap-y-1.5 sm:gap-x-6 sm:gap-y-5 ${isOpenable ? 'invisible' : ''}`}
          >
            {stickers.map((p, i) => {
              const span = i < 3 ? 'col-span-2' : 'col-span-3';
              const disabled = phase !== 'picking' || picks.length >= MAX_PICKS;
              return (
                <li key={p.slug} className={`grid place-items-center ${span} ${disabled ? 'pointer-events-none' : ''}`}>
                  <button
                    ref={(el) => {
                      stickerRefs.current[p.slug] = el;
                      if (i === 0) firstStickerRef.current = el;
                    }}
                    type="button"
                    aria-disabled={disabled || undefined}
                    aria-label={`Add ${p.name} to envelope, ${formatPrice(p.price)}`}
                    onClick={(e) => onStickerClick(p, e)}
                    className={`peel block min-h-11 min-w-11 w-full rounded-card p-1 transition-opacity duration-200 ${i >= 3 ? 'max-w-[9.5rem] sm:max-w-[13.5rem]' : 'max-w-[7.5rem] sm:max-w-[11rem]'} ${disabled ? 'cursor-default opacity-55' : ''}`}
                  >
                    <Peel
                      src={p.cutout ?? p.images[0].src}
                      snug
                      loose
                      arrive={i * 0.06}
                      tilt={STICKER_TILTS[i % STICKER_TILTS.length]}
                      onDrop={(x, y) => onStickerDrop(p, x, y)}
                      className="w-full"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
