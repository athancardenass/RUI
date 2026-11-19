// One element per page may carry the shared "product-photo" name, or the browser skips the
// transition. A tapped card claims it right before navigating.
const CLASS = 'vt-photo';

export function claimPhotoTransition(el: HTMLElement | null) {
  document.querySelectorAll<HTMLElement>(`.${CLASS}`).forEach((n) => {
    n.style.viewTransitionName = '';
    n.classList.remove(CLASS);
  });
  if (!el) return;
  el.style.viewTransitionName = 'product-photo';
  el.classList.add(CLASS);
}
