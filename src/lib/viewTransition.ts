import type { Product } from '../types/catalog.ts';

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

/** Called right before the page changes to a sticker's page. */
export function claimPhotoTransition(el: HTMLElement | null, _product?: Product) {
  flying = el !== null;
  name(flying ? el : null);
}

/** The sticker on the product page: takes the name when one is on its way, then releases it. */
export function landPhotoTransition(el: HTMLElement | null) {
  if (!el || !flying) return;
  flying = false;
  name(el);
  window.setTimeout(() => el.classList.contains(CLASS) && name(null), 900);
}
