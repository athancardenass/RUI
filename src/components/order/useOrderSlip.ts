import { useCallback, useEffect, useMemo, useState } from 'react';
import { site } from '../../config/site.ts';
import { copyText } from '../../lib/clipboard.ts';
import { buildOrderMessage, orderLinks, type OrderIntent, type OrderLine, type OrderTotals, type Platform, type PlatformLink } from '../../lib/order.ts';
import { PLATFORM_NAME } from '../ui/BrandIcons.tsx';

export const PLATFORMS: Platform[] = ['messenger', 'instagram', 'facebook'];

const NO_COPY = 'Couldn’t copy. Select the message and copy it.';

function statusFor(link: PlatformLink, copied: boolean): string {
  if (!copied) return NO_COPY;
  if (!link.connected) return `Copied. Our ${PLATFORM_NAME[link.platform]} isn’t connected yet.`;
  if (link.prefilled) return 'Opening Messenger. It’s filled in.';
  if (link.platform === 'facebook') return 'Copied. On our Page, tap Message and paste.';
  return 'Copied. Paste it in the chat.';
}

/** Shared order message, social links, clipboard copy and status state for OrderSlip and StickerEnvelope. */
export function useOrderSlip(lines: OrderLine[], intent: OrderIntent, totals?: OrderTotals) {
  const message = useMemo(() => buildOrderMessage(lines, intent, site.orderGreeting, totals), [lines, intent, totals]);
  const links = useMemo(() => orderLinks(site.social, message), [message]);
  const [status, setStatus] = useState('');
  const [stamp, setStamp] = useState(0);
  const offline = PLATFORMS.some((p) => !links[p].connected);

  useEffect(() => {
    setStamp(0);
    setStatus('');
  }, [message]);

  useEffect(() => {
    if (!stamp) return;
    const t = window.setTimeout(() => setStamp(0), 3200);
    return () => window.clearTimeout(t);
  }, [stamp]);

  const copy = useCallback(
    async (link?: PlatformLink) => {
      const ok = await copyText(message);
      setStatus(link ? statusFor(link, ok) : ok ? 'Copied.' : NO_COPY);
      if (ok) setStamp((n) => n + 1);
    },
    [message],
  );

  return { message, links, status, stamp, offline, copy };
}
