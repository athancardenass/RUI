import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getProduct } from '../lib/catalog.ts';

const KEY = 'rui-wishlist';

interface WishlistState {
  /** Product slugs, most recently saved first. */
  slugs: string[];
  toggle: (slug: string) => boolean;
  remove: (slug: string) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const saved = !get().slugs.includes(slug);
        set((s) => ({ slugs: saved ? [slug, ...s.slugs] : s.slugs.filter((x) => x !== slug) }));
        return saved;
      },
      remove: (slug) => set((s) => ({ slugs: s.slugs.filter((x) => x !== slug) })),
    }),
    {
      name: KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ slugs: s.slugs }),
      // Stored data is untrusted: keep unique strings that still match a product.
      merge: (persisted, current) => {
        const raw = (persisted as { slugs?: unknown } | undefined)?.slugs;
        const slugs = Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === 'string' && Boolean(getProduct(x))))] : [];
        return { ...current, slugs };
      },
    },
  ),
);

// Another tab changed the wishlist: reload it here too.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) void useWishlist.persist.rehydrate();
  });
}
