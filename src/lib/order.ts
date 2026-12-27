// Order messages and social links. Pure functions without DOM access, so they are easy to test.
import { formatPrice } from './format.ts';

export type OrderIntent = 'order' | 'preorder' | 'restock';
export type Platform = 'messenger' | 'instagram' | 'facebook';

export interface OrderLine {
  name: string;
  sku: string;
  /** The chosen variation, e.g. { label: 'Colorway', value: 'Sage' }. */
  option?: { label: string; value: string };
  /** Quantity of this line (shown when above 1). */
  qty?: number;
  /** Line price in pesos before any bundle saving. */
  price?: number;
  /** True when the price is the lowest across differing variants. */
  from?: boolean;
  url: string;
}

export interface OrderTotals {
  saving?: number;
  total?: number;
  from?: boolean;
}

export interface SocialHandles {
  instagram: string;
  facebook: string;
  messenger: string;
}

export interface PlatformLink {
  platform: Platform;
  href: string;
  /** False while the owner has not entered this account in src/config/site.ts. */
  connected: boolean;
  /** True when the link itself carries the message (Messenger's documented `text` parameter). */
  prefilled: boolean;
}

/** What the customer asks, for one piece and for several. */
const ASK: Record<OrderIntent, [string, string]> = {
  order: ['Can I order this, please?', 'Can I order these, please?'],
  preorder: ['Can I pre-order this, please?', 'Can I pre-order these, please?'],
  restock: ['Will this be back in stock?', 'Will these be back in stock?'],
};

export function buildOrderMessage(lines: OrderLine[], intent: OrderIntent, greeting: string, totals?: OrderTotals): string {
  const many = lines.length > 1;
  const priced = intent !== 'restock';
  const items = lines.map((l, i) => {
    const prefix = many ? `${i + 1}. ` : '';
    const qty = l.qty && l.qty > 1 ? ` × ${l.qty}` : '';
    const cost = priced && l.price !== undefined ? `, ${l.from ? 'from ' : ''}${formatPrice(l.price)}` : '';
    return [`${prefix}${l.name}${qty} (No. ${l.sku})${cost}`, l.option ? `${l.option.label}: ${l.option.value}` : '', many ? '' : l.url]
      .filter(Boolean)
      .join('\n');
  });

  const footer: string[] = [];
  if (priced && totals) {
    const saving = totals.saving ?? 0;
    if (saving > 0) footer.push(`Bundle: −${formatPrice(saving)}`);
    if (totals.total !== undefined && (many || saving > 0)) {
      footer.push(`Total: ${totals.from ? 'from ' : ''}${formatPrice(totals.total)}`);
    }
  }

  return [`${greeting} ${ASK[intent][many ? 1 : 0]}`, ...items, ...footer].join('\n');
}

/**
 * Accepts what an owner is likely to paste: "rui.studio", "@rui.studio", a profile URL,
 * or facebook.com/profile.php?id=123. Returns '' for anything unusable.
 */
export function normalizeHandle(value: string): string {
  let v = value.trim();
  if (!v) return '';
  if (/^(https?:\/\/|www\.)/i.test(v)) {
    try {
      const u = new URL(v.startsWith('www.') ? `https://${v}` : v);
      v = u.searchParams.get('id') ?? u.pathname.split('/').filter(Boolean).pop() ?? '';
    } catch {
      return '';
    }
  }
  v = v.replace(/^@/, '').replace(/\/+$/, '');
  return /^[A-Za-z0-9._-]{1,100}$/.test(v) ? v : '';
}

/** m.me links over this length drop the text parameter; the message is still copied to the clipboard. */
export const MESSENGER_URL_LIMIT = 2000;

export function orderLinks(handles: SocialHandles, message: string): Record<Platform, PlatformLink> {
  const ig = normalizeHandle(handles.instagram);
  const fb = normalizeHandle(handles.facebook);
  const ms = normalizeHandle(handles.messenger) || fb;

  let messenger = 'https://www.messenger.com/';
  let prefilled = false;
  if (ms) {
    const base = `https://m.me/${encodeURIComponent(ms)}`;
    const withText = `${base}?text=${encodeURIComponent(message)}`;
    prefilled = withText.length <= MESSENGER_URL_LIMIT;
    messenger = prefilled ? withText : base;
  }

  return {
    messenger: { platform: 'messenger', href: messenger, connected: Boolean(ms), prefilled },
    instagram: {
      platform: 'instagram',
      href: ig ? `https://ig.me/m/${encodeURIComponent(ig)}` : 'https://www.instagram.com/',
      connected: Boolean(ig),
      prefilled: false,
    },
    facebook: {
      platform: 'facebook',
      href: fb ? `https://www.facebook.com/${encodeURIComponent(fb)}` : 'https://www.facebook.com/',
      connected: Boolean(fb),
      prefilled: false,
    },
  };
}

/** Profile pages for "follow us" links (not order messages). */
export function profileLinks(handles: SocialHandles): Record<Platform, PlatformLink> {
  const ig = normalizeHandle(handles.instagram);
  const fb = normalizeHandle(handles.facebook);
  const ms = normalizeHandle(handles.messenger) || fb;
  return {
    instagram: { platform: 'instagram', href: ig ? `https://www.instagram.com/${encodeURIComponent(ig)}/` : 'https://www.instagram.com/', connected: Boolean(ig), prefilled: false },
    facebook: { platform: 'facebook', href: fb ? `https://www.facebook.com/${encodeURIComponent(fb)}` : 'https://www.facebook.com/', connected: Boolean(fb), prefilled: false },
    messenger: { platform: 'messenger', href: ms ? `https://m.me/${encodeURIComponent(ms)}` : 'https://www.messenger.com/', connected: Boolean(ms), prefilled: false },
  };
}

export function productUrl(origin: string, slug: string, variantId?: string): string {
  return `${origin}/products/${slug}${variantId ? `?v=${encodeURIComponent(variantId)}` : ''}`;
}
