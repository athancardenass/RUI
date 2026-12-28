import type { Tone } from '../types/catalog.ts';
import { getProduct } from './catalog.ts';

/** Every route carries its own flat palette band. */
export function linerFor(pathname: string): Tone {
  const [, section, id] = pathname.split('/');
  if (section === 'products') return getProduct(id)?.tone ?? 'sage';
  if (section === 'wishlist') return 'peach';
  if (section === 'about') return 'sage';
  if (section === 'contact') return 'periwinkle';
  if (!section) return 'butter';
  return 'sage';
}
