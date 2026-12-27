import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Copy } from 'lucide-react';
import { site } from '../../config/site.ts';
import type { OrderIntent, OrderLine } from '../../lib/order.ts';
import { formatPrice } from '../../lib/format.ts';
import { useMediaQuery } from '../../hooks/useMediaQuery.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { Tape } from '../journal/Tape.tsx';
import { PLATFORMS, useOrderSlip } from './useOrderSlip.ts';

export interface SlipTotals {
  subtotal: number;
  saving: number;
  total: number;
  from?: boolean;
}

interface Props {
  lines: OrderLine[];
  intent: OrderIntent;
  /** Shown in the slip header and used for the Bundle/Total message lines when present. */
  totals?: SlipTotals;
}

const TITLE: Record<OrderIntent, string> = { order: 'Order', preorder: 'Pre-order', restock: 'Ask for a restock' };
const URL_LINE = /^https?:\/\//;

/** The order note, taped to the desk: the chat apps, the message in the hand, the small print and a mobile bar when below the fold. */
export function OrderSlip({ lines, intent, totals }: Props) {
  const id = useId();
  const { message, links, status, stamp, offline, copy } = useOrderSlip(lines, intent, totals);
  const options = new Set(lines.flatMap((l) => (l.option ? [`${l.option.label}: ${l.option.value}`] : [])));
  const lg = useMediaQuery('(min-width: 64rem)');
  const messengerRef = useRef<HTMLAnchorElement>(null);
  const [belowFold, setBelowFold] = useState(false);

  const showBar = !lg && belowFold && lines.length > 0;
  const priced = intent !== 'restock';
  const pieceCount = lines.reduce((sum, l) => sum + (l.qty ?? 1), 0);
  const lineSum = lines.reduce((sum, l) => sum + (l.price ?? 0), 0);
  const barTotal = totals?.total ?? lineSum;
  const barFrom = totals?.from ?? lines.some((l) => l.from);

  // Track whether the slip's Messenger button sits below the viewport on phones; stays gone once scrolled past.
  useEffect(() => {
    if (lg) {
      setBelowFold(false);
      return;
    }
    const el = messengerRef.current;
    if (!el) return;

    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) {
        setBelowFold(false);
        return;
      }
      setBelowFold(r.top >= window.innerHeight - 4);
    };

    check();
    const io = new IntersectionObserver(check, { threshold: 0 });
    io.observe(el);
    const ro = new ResizeObserver(check);
    ro.observe(document.body);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [lg, lines.length, message]);

  // Keep focused elements clear of the fixed bottom bar while it is visible.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-order-bar', showBar);
    return () => document.documentElement.removeAttribute('data-order-bar');
  }, [showBar]);

  const MessengerIcon = PLATFORM_ICON.messenger;

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="stock @container relative px-5 py-6 sm:px-7 sm:py-7">
        <Tape print="candy" className="absolute -top-3 left-8 h-6 w-24 -rotate-3" />
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 id={`${id}-title`} className="font-display text-[1.75rem] leading-tight">
            {TITLE[intent]}
          </h2>
          {priced && totals && totals.total > 0 && (
            <p className="flex items-baseline gap-2">
              <span className="num text-xl font-semibold">
                <span className="sr-only">Total </span>
                {totals.from ? `From ${formatPrice(totals.total)}` : formatPrice(totals.total)}
              </span>
              {totals.saving > 0 && (
                <del className="num text-base text-ink-2">
                  <span className="sr-only">Before bundle </span>
                  {totals.from ? `From ${formatPrice(totals.subtotal)}` : formatPrice(totals.subtotal)}
                </del>
              )}
            </p>
          )}
        </div>

        {/* Sized by the slip's own width: Messenger full width, the other two side by side when they fit. */}
        <ul className="mt-5 grid gap-3 @min-[20rem]:grid-cols-2">
          {PLATFORMS.map((p) => {
            const link = links[p];
            const Icon = PLATFORM_ICON[p];
            return (
              <li key={p} className={p === 'messenger' ? '@min-[20rem]:col-span-2' : ''}>
                <a
                  ref={p === 'messenger' ? messengerRef : undefined}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => void copy(link)}
                  className={`btn w-full ${p === 'messenger' ? 'btn-primary' : ''}`}
                >
                  <Icon />
                  {PLATFORM_NAME[p]}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* The fold in the note. */}
        <div aria-hidden="true" className="my-5 border-t-2 border-dashed border-rule" />

        <figure className="relative">
          <div
            tabIndex={0}
            aria-label="Order message"
            className="ruled max-h-[15.75rem] overflow-auto px-1 pb-7 font-hand text-[1.125rem] whitespace-pre-wrap break-words"
          >
            {message.split('\n').map((line, i) =>
              options.has(line) ? (
                <Fragment key={i}>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.mark
                      key={line}
                      initial={{ opacity: 0.2, scale: 1.1, rotate: -2 }}
                      animate={{ opacity: 1, scale: [1.1, 0.96, 1], rotate: [-2, 0.5, 0] }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="-mx-1 inline-block rounded-md bg-butter px-1 text-ink"
                    >
                      {line}
                    </m.mark>
                  </AnimatePresence>
                  {'\n'}
                </Fragment>
              ) : URL_LINE.test(line) ? (
                <span key={i} className="block truncate">
                  {line}
                </span>
              ) : (
                <span key={i}>
                  {line}
                  {'\n'}
                </span>
              ),
            )}
          </div>
          {/* Hangs off the note's last rule, over the blank line kept for it, so it covers no line of the message. */}
          {stamp > 0 && (
            <span key={stamp} aria-hidden="true" className="stamp-ink pointer-events-none absolute -bottom-3 right-3 px-3 py-1.5">
              Copied
            </span>
          )}
        </figure>

        <div className="mt-3 flex items-center gap-x-4">
          <button type="button" onClick={() => void copy()} aria-label="Copy message" className="text-link inline-flex min-h-11 shrink-0 items-center gap-2 bg-transparent">
            <Copy size={18} aria-hidden="true" />
            Copy
          </button>
          {/* Said once to a screen reader; sighted readers have the stamp for "Copied". */}
          <p role="status" aria-live="polite" className="sr-only">
            {status}
          </p>
          <p aria-hidden="true" className="min-w-0 text-sm font-semibold">
            {status.replace(/^Copied\.\s*/, '')}
          </p>
        </div>

        <div className="mt-3 space-y-1 border-t border-rule pt-3 text-sm text-ink-2">
          <p>You pay in the chat, never here.</p>
          {site.demoMode && offline && <p>Preview: the chats aren’t connected yet.</p>}
        </div>
      </div>

      {/* Fixed bottom bar on phones while the real Messenger button is still below the viewport. */}
      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-ivory text-ink shadow-card lg:hidden">
          <div className="page flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="min-w-0">
              {priced && barTotal > 0 ? (
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="num text-lg font-semibold leading-tight">
                    {barFrom ? `From ${formatPrice(barTotal)}` : formatPrice(barTotal)}
                  </span>
                  {pieceCount > 1 && <span className="num text-sm text-ink-2">{pieceCount} pieces</span>}
                </p>
              ) : (
                <p className="font-display text-lg leading-tight">{TITLE[intent]}</p>
              )}
            </div>
            <a
              href={links.messenger.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void copy(links.messenger)}
              className="btn btn-primary shrink-0"
            >
              <MessengerIcon />
              {PLATFORM_NAME.messenger}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
