// Order messages and social links. Pure functions: no config or DOM access, so they are easy to test.

export type OrderIntent = 'order' | 'preorder' | 'restock' | 'wishlist';
export type Platform = 'messenger' | 'instagram' | 'facebook';

export interface OrderLine {
  name: string;
  sku: string;
  /** The chosen variation, e.g. { label: 'Colorway', value: 'Sage' }. */
  option?: { label: string; value: string };
  url: string;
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

const INTRO: Record<OrderIntent, string> = {
  order: 'I’d like to order:',
  preorder: 'I’d like to pre-order:',
  restock: 'I’m hoping this comes back in stock:',
  wishlist: 'I’d like to ask about these from my wishlist:',
};

const OUTRO: Record<OrderIntent, [string, string]> = {
  order: ['Is it available?', 'Are they available?'],
  preorder: ['When will it be ready?', 'When will they be ready?'],
  restock: ['Will it be restocked?', 'Will they be restocked?'],
  wishlist: ['Is it available?', 'Are they available?'],
};

export function buildOrderMessage(lines: OrderLine[], intent: OrderIntent, greeting: string): string {
  const many = lines.length > 1;
  const items = lines
    .map((l, i) =>
      [`${many ? `${i + 1}. ` : ''}${l.name} (No. ${l.sku})`, l.option ? `${l.option.label}: ${l.option.value}` : '', l.url]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n\n');
  return `${greeting} ${INTRO[intent]}\n\n${items}\n\n${OUTRO[intent][many ? 1 : 0]} Thank you!`;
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
