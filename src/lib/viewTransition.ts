import type { Product } from '../types/catalog.ts';
import { isSticker } from './catalog.ts';

// A tapped sticker grows into the same sticker on its own page: both carry the "product-photo" name while the
// page changes. One element at a time may carry it, or the browser skips the transition.
const CLASS = 'vt-photo';
let flying = false;

function name(el: HTMLElement | null) {
  document.querySelectorAll<HTMLElement>(`.${CLASS}`).forEach((n) => {
    n.style.viewTransitionName = '';
    n.classList.remove(CLASS);
  });
  if (!el) return;
  el.style.viewTransitionName = 'product-photo';
  el.classList.add(CLASS);
}

/** Called right before the page changes. Any other product's page opens with a photo, so there the page only turns. */
export function claimPhotoTransition(el: HTMLElement | null, product: Product) {
  flying = el !== null && isSticker(product);
  name(flying ? el : null);
}

/** The sticker on the product page: takes the name when one is on its way, and gives it back once it lies there, so it turns away with its page later. */
export function landPhotoTransition(el: HTMLElement | null) {
  if (!el || !flying) return;
  flying = false;
  name(el);
  window.setTimeout(() => el.classList.contains(CLASS) && name(null), 900);
}
