import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getProduct } from '../lib/catalog.ts';

const KEY = 'rui-wishlist';
export const MAX_QTY = 20;

export function clampQty(n: unknown): number {
  return typeof n === 'number' && Number.isFinite(n) ? Math.min(MAX_QTY, Math.max(1, Math.round(n))) : 1;
}

/** Validates untrusted persisted wishlist data (v1 or v2): keeps valid unique slugs and 1..20 quantities. */
export function sanitizeWishlist(persisted: unknown): { slugs: string[]; qty: Record<string, number> } {
  const data = persisted && typeof persisted === 'object' && !Array.isArray(persisted) ? (persisted as { slugs?: unknown; qty?: unknown }) : undefined;
  const rawSlugs = data?.slugs;
  const slugs = Array.isArray(rawSlugs) ? [...new Set(rawSlugs.filter((x): x is string => typeof x === 'string' && Boolean(getProduct(x))))] : [];
  const rawQty = data?.qty && typeof data.qty === 'object' && !Array.isArray(data.qty) ? (data.qty as Record<string, unknown>) : undefined;
  const qty: Record<string, number> = {};
  for (const slug of slugs) {
    qty[slug] = rawQty && Object.hasOwn(rawQty, slug) ? clampQty(rawQty[slug]) : 1;
  }
  return { slugs, qty };
}

interface WishlistState {
  /** Product slugs, most recently saved first. */
  slugs: string[];
  /** Quantity per saved slug (1 to 20). */
  qty: Record<string, number>;
  toggle: (slug: string) => boolean;
  setQty: (slug: string, qty: number) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      qty: {},
      toggle: (slug) => {
        const saved = !get().slugs.includes(slug);
        set((s) => {
          if (saved) return { slugs: [slug, ...s.slugs], qty: { ...s.qty, [slug]: 1 } };
          const { [slug]: _, ...rest } = s.qty;
          return { slugs: s.slugs.filter((x) => x !== slug), qty: rest };
        });
        return saved;
      },
      setQty: (slug, qty) => {
        if (!get().slugs.includes(slug) || typeof qty !== 'number' || !Number.isFinite(qty)) return;
        const next = clampQty(qty);
        set((s) => ({ qty: { ...s.qty, [slug]: next } }));
      },
    }),
    {
      name: KEY,
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ slugs: s.slugs, qty: s.qty }),
      migrate: (persisted) => sanitizeWishlist(persisted),
      merge: (persisted, current) => ({ ...current, ...sanitizeWishlist(persisted) }),
    },
  ),
);

// Another tab changed the wishlist: reload it here too.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) void useWishlist.persist.rehydrate();
  });
}
