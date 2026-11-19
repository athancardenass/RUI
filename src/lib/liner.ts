import type { Tone } from '../types/catalog.ts';
import { getCategory, getProduct } from './catalog.ts';

/** Every page has its own desk color: a shelf or a product takes its category's color. */
export function linerFor(pathname: string): Tone {
  const [, section, id] = pathname.split('/');
  if (section === 'shop' && id) return getCategory(id)?.tone ?? 'sage';
  if (section === 'products' && id) return getCategory(getProduct(id)?.category)?.tone ?? 'sage';
  if (section === 'wishlist') return 'peach';
  if (section === 'about') return 'butter';
  if (section === 'contact') return 'periwinkle';
  return 'sage';
}
