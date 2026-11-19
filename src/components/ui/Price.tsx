import type { Product, ProductVariant } from '../../types/catalog.ts';
import { priceOf, priceRange } from '../../lib/catalog.ts';
import { formatPrice } from '../../lib/format.ts';

/** A product's price; "From" when variants differ and none is chosen. */
export function Price({ product, variant, className = '' }: { product: Product; variant?: ProductVariant; className?: string }) {
  if (variant) return <span className={`num ${className}`}>{formatPrice(priceOf(product, variant))}</span>;
  const { min, max } = priceRange(product);
  return <span className={`num ${className}`}>{min === max ? formatPrice(min) : `From ${formatPrice(min)}`}</span>;
}
