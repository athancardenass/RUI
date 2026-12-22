import type { Availability, Product, ProductImage, ProductVariant, SortKey } from '../types/catalog.ts';
import { products } from '../data/products.ts';
import { categories } from '../data/categories.ts';
import { collections } from '../data/collections.ts';

export { products, categories, collections };

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string | undefined) => (slug ? bySlug.get(slug) : undefined);
export const getCategory = (id: string | undefined) => categories.find((c) => c.id === id);
export const getCollection = (id: string | undefined) => collections.find((c) => c.id === id);

/** The name without its kind ("Apple Cat sticker" becomes "Apple Cat"), for places where the picture says the kind. */
export const shortName = (p: Product) => p.name.replace(/ (sticker|washi (tape|set)|(acrylic )?keychain)$/, '');

/** Its own page opens with the same die-cut that lies on every other page; any other product's page opens with a photo. */
export const isSticker = (p: Product) => p.category === 'stickers';

export const isOrderable = (a: Availability) => a !== 'sold-out';
export const availabilityOf = (p: Product, v?: ProductVariant) => v?.availability ?? p.availability;
export const priceOf = (p: Product, v?: ProductVariant) => v?.price ?? p.price;

/** The requested variant, else the first one that can be ordered, else the first. */
export function variantFor(p: Product, id?: string | null): ProductVariant | undefined {
  const vs = p.variants;
  if (!vs?.length) return undefined;
  return vs.find((v) => v.id === id) ?? vs.find((v) => isOrderable(availabilityOf(p, v))) ?? vs[0];
}

export function priceRange(p: Product): { min: number; max: number } {
  const prices = p.variants?.length ? p.variants.map((v) => priceOf(p, v)) : [p.price];
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/** Variant photo first, then the shared gallery, without repeats. */
export function galleryFor(p: Product, v?: ProductVariant): ProductImage[] {
  const seen = new Set<string>();
  return [v?.image, ...p.images].filter((img): img is ProductImage => {
    if (!img || seen.has(img.src)) return false;
    seen.add(img.src);
    return true;
  });
}

export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const haystacks = new Map(
  products.map((p) => [
    p.slug,
    normalize(
      [
        p.name,
        p.sku,
        `no. ${p.sku}`,
        p.summary,
        getCategory(p.category)?.name ?? '',
        getCollection(p.collection)?.name ?? '',
        ...(p.tags ?? []),
        ...(p.variants ?? []).map((v) => v.name),
      ].join(' '),
    ),
  ]),
);

export function matchesQuery(p: Product, query: string): boolean {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const hay = haystacks.get(p.slug) ?? '';
  return tokens.every((t) => hay.includes(t));
}

const order = new Map(products.map((p, i) => [p.slug, i]));
export const SORTS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'newest', label: 'Newest' },
  { key: 'price-asc', label: 'Lowest price' },
  { key: 'price-desc', label: 'Highest price' },
  { key: 'name', label: 'A to Z' },
];
export const isSortKey = (s: string | null): s is SortKey => SORTS.some((o) => o.key === s);

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const idx = (p: Product) => order.get(p.slug) ?? 0;
  const copy = [...list];
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => b.addedAt.localeCompare(a.addedAt) || idx(a) - idx(b));
    case 'price-asc':
      return copy.sort((a, b) => priceRange(a).min - priceRange(b).min || idx(a) - idx(b));
    case 'price-desc':
      return copy.sort((a, b) => priceRange(b).min - priceRange(a).min || idx(a) - idx(b));
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      // Featured pieces first, then catalog order; sold-out pieces sink to the end.
      return copy.sort((a, b) => rank(a) - rank(b) || idx(a) - idx(b));
  }
}
const rank = (p: Product) => (p.availability === 'sold-out' ? 2 : p.featured ? 0 : 1);

export interface CatalogQuery {
  q?: string;
  category?: string;
  collection?: string;
  inStock?: boolean;
  sort?: SortKey;
}

export function queryCatalog({ q = '', category, collection, inStock, sort = 'featured' }: CatalogQuery): Product[] {
  const list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!collection || p.collection === collection) &&
      (!inStock || isOrderable(p.availability)) &&
      matchesQuery(p, q),
  );
  return sortProducts(list, sort);
}

/** Same collection first, then same category; orderable pieces before sold-out ones. */
export function relatedProducts(p: Product, n = 4): Product[] {
  const score = (o: Product) => (o.collection && o.collection === p.collection ? 0 : 2) + (o.category === p.category ? 0 : 1) + (isOrderable(o.availability) ? 0 : 3);
  return products
    .filter((o) => o.slug !== p.slug && (o.category === p.category || (o.collection && o.collection === p.collection)))
    .sort((a, b) => score(a) - score(b) || (order.get(a.slug) ?? 0) - (order.get(b.slug) ?? 0))
    .slice(0, n);
}
