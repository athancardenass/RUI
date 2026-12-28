import type { Product } from '../types/catalog.ts';
import { STICKER_TIERS } from '../data/products.ts';

export interface BundleLine {
  product: Pick<Product, 'price'>;
  qty: number;
}

export interface BundleTotals {
  subtotal: number;
  saving: number;
  total: number;
}

const TIERS = Object.entries(STICKER_TIERS)
  .map(([k, v]) => [Number(k), v] as const)
  .filter(([k, v]) => Number.isInteger(k) && k > 0 && Number.isFinite(v) && v >= 0);

/** Cheapest total for `count` single stickers (designs may be mixed). */
export function stickerBundlePrice(count: number): number {
  const n = Math.max(0, Math.floor(count));
  if (n === 0) return 0;
  const unit = STICKER_TIERS[1] ?? Math.min(...TIERS.map(([k, v]) => v / k));
  const dp = new Array<number>(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i - 1] + unit;
    for (const [qty, price] of TIERS) {
      if (i >= qty) dp[i] = Math.min(dp[i], dp[i - qty] + price);
    }
  }
  return dp[n];
}

/** Subtotal, bundle saving and total for `{ product, qty }` sticker lines. */
export function bundleTotals(lines: readonly BundleLine[]): BundleTotals {
  let count = 0;
  let subtotal = 0;

  for (const line of lines) {
    const qty = Number.isFinite(line.qty) ? Math.max(0, Math.floor(line.qty)) : 0;
    if (qty === 0) continue;
    count += qty;
    subtotal += line.product.price * qty;
  }

  const total = Math.min(subtotal, stickerBundlePrice(count));
  const saving = subtotal - total;
  return { subtotal, saving, total };
}
