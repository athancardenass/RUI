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
  heading?: string;
}

const PLATFORMS: Platform[] = ['messenger', 'instagram', 'facebook'];

function statusFor(link: PlatformLink, copied: boolean): string {
  const name = PLATFORM_NAME[link.platform];
  if (!copied) return `${name} is opening. We couldn’t copy the message automatically, so select it above and copy it.`;
  if (!link.connected) return `Message copied. RÜI’s ${name} isn’t connected yet, so ${name} opens on its home page.`;
  if (link.prefilled) return 'Opening Messenger with your message filled in. It is on your clipboard too.';
  if (link.platform === 'facebook') return 'Message copied. On RÜI’s Facebook Page, tap Message, paste it and send.';
  return `Message copied. Paste it into the ${name} chat and send.`;
}

// Unconnected accounts are explained once, in the small print, not under every button.
function captionFor(link: PlatformLink): string {
  if (!link.connected) return '';
  return link.prefilled ? 'Message filled in for you' : 'Paste the copied message';
}

/** The order note, taped to the desk: the chat apps, the message in the hand, and the small print. */
export function OrderSlip({ lines, intent, heading }: Props) {
  const id = useId();
  const message = useMemo(() => buildOrderMessage(lines, intent, site.orderGreeting), [lines, intent]);
  const links = useMemo(() => orderLinks(site.social, message), [message]);
  const [status, setStatus] = useState('');
  const options = new Set(lines.flatMap((l) => (l.option ? [`${l.option.label}: ${l.option.value}`] : [])));
  const offline = PLATFORMS.some((p) => !links[p].connected);

  const title = heading ?? (intent === 'restock' ? 'Ask about a restock' : intent === 'preorder' ? 'Pre-order in a message' : 'Order in a message');
  const intro =
    intent === 'wishlist'
      ? 'Send your whole list in one message. We reply with what is available.'
      : 'Pick a chat app. Your message is written for you, so you only need to send it.';

  async function copyOnly() {
    setStatus((await copyText(message)) ? 'Message copied.' : 'We couldn’t copy it automatically. Select the message above and copy it.');
  }

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="stock @container relative px-5 py-6 sm:px-7 sm:py-7">
        <Tape print="candy" className="absolute -top-3 left-8 h-6 w-24 -rotate-3" />
        <h2 id={`${id}-title`} className="font-display text-[1.75rem] leading-tight">
          {title}
        </h2>
        <p className="mt-2 max-w-[46ch] text-[0.9375rem] text-ink-2">{intro}</p>

        {/* Sized by the slip's own width: Messenger full width, the other two side by side when they fit. */}
        <ul className="mt-6 grid gap-x-3 gap-y-4 @min-[20rem]:grid-cols-2">
          {PLATFORMS.map((p) => {
            const link = links[p];
            const Icon = PLATFORM_ICON[p];
            return (
              <li key={p} className={`flex flex-col gap-2 ${p === 'messenger' ? '@min-[20rem]:col-span-2' : ''}`}>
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
                {captionFor(link) && <span className="text-center text-[0.8125rem] text-ink-2">{captionFor(link)}</span>}
              </li>
            );
          })}
        </ul>

        {/* The fold in the note. */}
        <div aria-hidden="true" className="my-6 border-t-2 border-dashed border-rule" />

        <figure>
          <figcaption className="text-sm font-semibold text-ink-2">Your message</figcaption>
          <div
            tabIndex={0}
            aria-label="Order message"
            className="ruled mt-2 max-h-[15.75rem] overflow-auto px-1 font-hand text-[1.125rem] whitespace-pre-wrap break-words"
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


        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button type="button" onClick={copyOnly} className="text-link inline-flex min-h-11 items-center gap-2 bg-transparent">
            <Copy size={18} aria-hidden="true" />
            Copy message
          </button>
        </div>
        <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold">
          {status}
        </p>

        <div className="mt-4 space-y-2 border-t border-rule pt-4 text-sm text-ink-2">
          {site.demoMode && offline && (
            <p>Preview: RÜI’s chat accounts aren’t connected yet, so these buttons open each app’s home page. Your message is still copied.</p>
          )}
          <p>No payment happens on this site. We confirm stock, the total and delivery with you in the chat.</p>
        </div>
      </div>
    </section>
  );
}
