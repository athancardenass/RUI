// Sample art for RÜI: the favicon, drawn from the palette colors and ink.
import { C, doc } from './lib.mjs';

/** Favicon: the RÜI sticker, an ink label with the two umlaut dots. */
export function favicon() {
  return doc(64, 64, '',
    `<rect x="2" y="2" width="60" height="60" rx="15" fill="${C.ivory}"/><rect x="6" y="6" width="52" height="52" rx="12" fill="${C.ink}"/>` +
    `<text x="32" y="48" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="34" fill="${C.ivory}">R</text>` +
    `<circle cx="25" cy="15" r="4.5" fill="${C.periwinkle}"/><circle cx="39" cy="15" r="4.5" fill="${C.peach}"/>`);
}
