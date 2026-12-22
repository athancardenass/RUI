/**
 * A saved piece flies to the header's heart: a copy of its cut-out leaves from the picture near the button,
 * rises in a small arc and shrinks to a speck, then the count is stamped. Nothing flies under reduced
 * motion or when no picture lies near the button. The copy takes no clicks and removes itself.
 */
export function flyToHeart(from: Element, cutout?: string) {
  const heart = document.querySelector<HTMLElement>('[data-heart]');
  const near = from.closest('article') ?? from.closest('[data-desk]');
  const pic = near?.querySelector<HTMLImageElement>('.peel-pic img') ?? near?.querySelector<HTMLImageElement>('img');
  if (!heart || !pic || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const a = pic.getBoundingClientRect();
  const b = heart.getBoundingClientRect();
  const [x0, y0, x1, y1] = [a.left + a.width / 2, a.top + a.height / 2, b.left + b.width / 2, b.top + b.height / 2];
  // The arc bows to the side that is up: a control point off the middle of the way.
  const [dx, dy] = [x1 - x0, y1 - y0];
  const dist = Math.hypot(dx, dy) || 1;
  const up = dx > 0 ? -1 : 1;
  const [cx, cy] = [(x0 + x1) / 2 + ((up * dy) / dist) * dist * 0.25, (y0 + y1) / 2 - (Math.abs(dx) / dist) * dist * 0.25];
  const frames = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const [x, y] = [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1];
    return { transform: `translate(${x - a.width / 2}px, ${y - a.height / 2}px) scale(${1 - 0.88 * t})` };
  });

  const copy = new Image();
  copy.src = cutout ?? (pic.currentSrc || pic.src);
  copy.alt = '';
  copy.setAttribute('aria-hidden', 'true');
  copy.style.cssText = `position:fixed;left:0;top:0;width:${a.width}px;height:${a.height}px;object-fit:contain;pointer-events:none;z-index:60;filter:var(--filter-sticker)`;

  // A photo page may not have shown the cut-out yet: it takes off once it is loaded.
  copy.decode().then(
    () => {
      document.body.append(copy);
      const flight = copy.animate(frames, { duration: 600, easing: 'cubic-bezier(0.45, 0, 0.55, 1)' });
      flight.onfinish = () => {
        copy.remove();
        const count = heart.querySelector<HTMLElement>('.num');
        if (!count) return;
        count.style.animation = 'stamp 380ms var(--ease-out)';
        count.addEventListener('animationend', () => (count.style.animation = ''), { once: true });
      };
      flight.oncancel = () => copy.remove();
    },
    () => {},
  );
}
