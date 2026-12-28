import type { Product } from '../../types/catalog.ts';
import { formatPrice } from '../../lib/format.ts';

export function Price({ product, className = '' }: { product: Product; className?: string }) {
  return <span className={`num ${className}`}>{formatPrice(product.price)}</span>;
}
