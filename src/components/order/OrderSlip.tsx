import { Fragment, useId, useMemo, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Copy } from 'lucide-react';
import { site } from '../../config/site.ts';
import { buildOrderMessage, orderLinks, type OrderIntent, type OrderLine, type Platform, type PlatformLink } from '../../lib/order.ts';
import { copyText } from '../../lib/clipboard.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { Tape } from '../journal/Tape.tsx';

interface Props {
  lines: OrderLine[];
  intent: OrderIntent;
}

const PLATFORMS: Platform[] = ['messenger', 'instagram', 'facebook'];

const NO_COPY = 'Couldn’t copy. Select the message and copy it.';

function statusFor(link: PlatformLink, copied: boolean): string {
  if (!copied) return NO_COPY;
  if (!link.connected) return `Copied. Our ${PLATFORM_NAME[link.platform]} isn’t connected yet.`;
  if (link.prefilled) return 'Opening Messenger. It’s filled in.';
  if (link.platform === 'facebook') return 'Copied. On our Page, tap Message and paste.';
  return 'Copied. Paste it in the chat.';
}

const TITLE: Record<OrderIntent, string> = { order: 'Order', preorder: 'Pre-order', restock: 'Ask for a restock' };

/** The order note, taped to the desk: the chat apps, the message in the hand, and the small print. */
export function OrderSlip({ lines, intent }: Props) {
  const id = useId();
  const message = useMemo(() => buildOrderMessage(lines, intent, site.orderGreeting), [lines, intent]);
  const links = useMemo(() => orderLinks(site.social, message), [message]);
  const [status, setStatus] = useState('');
  const options = new Set(lines.flatMap((l) => (l.option ? [`${l.option.label}: ${l.option.value}`] : [])));
  const offline = PLATFORMS.some((p) => !links[p].connected);

  async function copyOnly() {
    setStatus((await copyText(message)) ? 'Copied.' : NO_COPY);
  }

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="stock @container relative px-5 py-6 sm:px-7 sm:py-7">
        <Tape print="candy" className="absolute -top-3 left-8 h-6 w-24 -rotate-3" />
        <h2 id={`${id}-title`} className="font-display text-[1.75rem] leading-tight">
          {TITLE[intent]}
        </h2>

        {/* Sized by the slip's own width: Messenger full width, the other two side by side when they fit. */}
        <ul className="mt-5 grid gap-3 @min-[20rem]:grid-cols-2">
          {PLATFORMS.map((p) => {
            const link = links[p];
            const Icon = PLATFORM_ICON[p];
            return (
              <li key={p} className={p === 'messenger' ? '@min-[20rem]:col-span-2' : ''}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={async () => setStatus(statusFor(link, await copyText(message)))}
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

        <figure>
          <div
            tabIndex={0}
            aria-label="Order message"
            className="ruled max-h-[15.75rem] overflow-auto px-1 font-hand text-[1.125rem] whitespace-pre-wrap break-words"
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
              ) : (
                <span key={i}>
                  {line}
                  {'\n'}
                </span>
              ),
            )}
          </div>
        </figure>

        <div className="mt-3 flex items-center gap-x-4">
          <button type="button" onClick={copyOnly} aria-label="Copy message" className="text-link inline-flex min-h-11 shrink-0 items-center gap-2 bg-transparent">
            <Copy size={18} aria-hidden="true" />
            Copy
          </button>
          <p role="status" aria-live="polite" className="min-w-0 text-sm font-semibold">
            {status}
          </p>
        </div>

        <div className="mt-3 space-y-1 border-t border-rule pt-3 text-sm text-ink-2">
          <p>You pay in the chat, never here.</p>
          {site.demoMode && offline && <p>Preview: the chats aren’t connected yet.</p>}
        </div>
      </div>
    </section>
  );
}
