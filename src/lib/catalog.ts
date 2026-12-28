import type { Availability, Product } from '../types/catalog.ts';
import { products } from '../data/products.ts';

export { products };

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string | undefined) => (slug ? bySlug.get(slug) : undefined);

/** The name without its kind ("Apple Cat sticker" becomes "Apple Cat"), for places where the picture says the kind. */
export const shortName = (p: Product) => p.name.replace(/ sticker$/, '');

export const isOrderable = (a: Availability) => a !== 'sold-out';
