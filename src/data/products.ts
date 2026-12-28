import type { Product, ProductDetail, ProductImage } from '../types/catalog.ts';
import { formatPrice } from '../lib/format.ts';

/**
 * RÜI sticker catalog.
 *
 * To add a sticker: copy an entry, give it a unique `slug` and `sku`, choose a `tone`,
 * and place `main.webp` and `cutout.webp` in `public/images/products/<slug>/`.
 */

const shot = (slug: string, file: string, alt: string): ProductImage => ({
  src: `/images/products/${slug}/${file}.webp`,
  alt,
});
const cutout = (slug: string) => `/images/products/${slug}/cutout.webp`;

/** Single-sticker bundle tiers: quantity -> total price in whole currency units. */
export const STICKER_TIERS = { 1: 25, 2: 45, 3: 65 } as const satisfies Record<number, number>;

/** Shared by every die-cut sticker, so the bundle price is edited once. */
const STICKER_DETAILS: ProductDetail[] = [
  {
    label: 'Bundle',
    value: Object.entries(STICKER_TIERS)
      .filter(([qty]) => Number(qty) > 1)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([qty, price]) => `${qty} for ${formatPrice(price)}`)
      .join(' · '),
  },
];

export const products: Product[] = [
  {
    slug: 'apple-cat-sticker',
    sku: '021',
    name: 'Apple Cat sticker',
    tone: 'sage',
    price: 25,
    availability: 'in-stock',
    summary: 'A wide-eyed black cat, right where the apple core should be.',
    details: STICKER_DETAILS,
    images: [shot('apple-cat-sticker', 'main', 'Apple Cat sticker: a black cat with amber eyes inside a halved red apple')],
    cutout: cutout('apple-cat-sticker'),
    addedAt: '2026-12-22',
  },
  {
    slug: 'flower-frog-sticker',
    sku: '023',
    name: 'Flower Frog sticker',
    tone: 'butter',
    price: 25,
    availability: 'low-stock',
    summary: 'A blushing green frog in the middle of a pink flower.',
    details: STICKER_DETAILS,
    images: [shot('flower-frog-sticker', 'main', 'Flower Frog sticker: a green frog with pink cheeks in the center of a pink flower')],
    cutout: cutout('flower-frog-sticker'),
    addedAt: '2026-12-22',
  },
  {
    slug: 'star-egg-sticker',
    sku: '025',
    name: 'Star Egg sticker',
    tone: 'peach',
    price: 25,
    availability: 'in-stock',
    summary: 'A fried egg with a smiling star for a yolk.',
    details: STICKER_DETAILS,
    images: [shot('star-egg-sticker', 'main', 'Star Egg sticker: a fried egg with a smiling star-shaped yolk and spring onion')],
    cutout: cutout('star-egg-sticker'),
    addedAt: '2026-12-22',
  },
  {
    slug: 'cat-drated-sticker',
    sku: '022',
    name: 'Cat-drated sticker',
    tone: 'periwinkle',
    price: 25,
    availability: 'low-stock',
    summary: 'A calico cat with one thing to say: stay hydrated.',
    details: STICKER_DETAILS,
    images: [shot('cat-drated-sticker', 'main', 'Cat-drated sticker: a calico cat lying down, with a speech bubble that says stay hydrated')],
    cutout: cutout('cat-drated-sticker'),
    addedAt: '2026-12-22',
  },
  {
    slug: 'ducky-sticker',
    sku: '024',
    name: 'Ducky sticker',
    tone: 'periwinkle',
    price: 25,
    availability: 'low-stock',
    summary: 'A white duck, flat on its face and fast asleep.',
    details: STICKER_DETAILS,
    images: [shot('ducky-sticker', 'main', 'Ducky sticker: a white duck asleep face down with its tail in the air')],
    cutout: cutout('ducky-sticker'),
    addedAt: '2026-12-22',
  },
];
