import { useEffect, useId, useRef, useState } from 'react';
import { Copy } from 'lucide-react';
import { site } from '../../config/site.ts';
import type { OrderIntent, OrderLine } from '../../lib/order.ts';
import { formatPrice } from '../../lib/format.ts';
import { useMediaQuery } from '../../hooks/useMediaQuery.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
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
  totals?: SlipTotals;
}

const TITLE: Record<OrderIntent, string> = { order: 'Order', preorder: 'Pre-order', restock: 'Restock' };
const URL_LINE = /^https?:\/\//;

/** Plain ivory order block: chat buttons, Onest message preview, Copy and fixed phone bar when below the fold. */
export function OrderSlip({ lines, intent, totals }: Props) {
  const id = useId();
  const { message, links, status, stamp, offline, copy } = useOrderSlip(lines, intent, totals);
  const lg = useMediaQuery('(min-width: 64rem)');
  const messengerRef = useRef<HTMLAnchorElement>(null);
  const [belowFold, setBelowFold] = useState(false);

  const showBar = !lg && belowFold && lines.length > 0;
  const priced = intent !== 'restock';
  const pieceCount = lines.reduce((sum, l) => sum + (l.qty ?? 1), 0);
  const lineSum = lines.reduce((sum, l) => sum + (l.price ?? 0), 0);
  const barTotal = totals?.total ?? lineSum;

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

  useEffect(() => {
    document.documentElement.toggleAttribute('data-order-bar', showBar);
    return () => document.documentElement.removeAttribute('data-order-bar');
  }, [showBar]);

  const MessengerIcon = PLATFORM_ICON.messenger;

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="stock @container relative px-5 py-6 sm:px-7 sm:py-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 id={`${id}-title`} className="font-display text-[1.75rem] leading-tight">
            {TITLE[intent]}
          </h2>
          {priced && totals && totals.total > 0 && (
            <p className="flex items-baseline gap-2">
              <span className="num text-xl font-bold">
                <span className="sr-only">Total </span>
                {formatPrice(totals.total)}
              </span>
              {totals.saving > 0 && (
                <del className="num text-base text-ink-2">
                  <span className="sr-only">Before bundle </span>
                  {formatPrice(totals.subtotal)}
                </del>
              )}
            </p>
          )}
        </div>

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

        <div aria-hidden="true" className="my-5 border-t border-rule" />

        <figure className="relative">
          <div
            tabIndex={0}
            aria-label="Order message"
            className="max-h-56 overflow-auto rounded-xl bg-butter/30 px-3.5 py-3 pb-7 font-sans text-[0.9375rem] font-medium leading-relaxed whitespace-pre-wrap break-words"
          >
            {message.split('\n').map((line, i) =>
              URL_LINE.test(line) ? (
                <span key={i} className="block truncate text-ink-2">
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
          {stamp > 0 && (
            <span key={stamp} aria-hidden="true" className="stamp-ink pointer-events-none absolute -bottom-3 right-3 bg-ivory px-3 py-1.5">
              Copied
            </span>
          )}
        </figure>

        <div className="mt-3 flex items-center gap-x-4">
          <button type="button" onClick={() => void copy()} aria-label="Copy message" className="text-link inline-flex min-h-11 shrink-0 items-center gap-2 bg-transparent">
            <Copy size={18} aria-hidden="true" />
            Copy
          </button>
          <p role="status" aria-live="polite" className="sr-only">
            {status}
          </p>
          <p aria-hidden="true" className="min-w-0 text-sm font-bold">
            {status.replace(/^Copied\.\s*/, '')}
          </p>
        </div>

        <div className="mt-3 space-y-1 border-t border-rule pt-3 text-sm text-ink-2">
          <p>You pay in the chat, never here.</p>
          {site.demoMode && offline && <p>Preview: the chats aren’t connected yet.</p>}
        </div>
      </div>

      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-ivory text-ink shadow-card lg:hidden">
          <div className="page flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="min-w-0">
              {priced && barTotal > 0 ? (
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="num text-lg font-bold leading-tight">{formatPrice(barTotal)}</span>
                  {pieceCount > 1 && <span className="num text-sm text-ink-2">{pieceCount} stickers</span>}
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
