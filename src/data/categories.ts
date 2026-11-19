import type { Category } from '../types/catalog.ts';

/**
 * Shop categories, in menu order. Add a category here, then point products at its `id`.
 * `tone` is one of the RÜI palette colors and drives the category's tab and painted wash.
 */
export const categories: Category[] = [
  {
    id: 'sticker-sheets',
    name: 'Sticker sheets',
    singular: 'Sticker sheet',
    tone: 'peach',
    blurb: 'Kiss-cut sheets for journals, letters and laptop lids.',
    coverProduct: 'fruit-stand-sticker-sheet',
  },
  {
    id: 'washi-tapes',
    name: 'Washi tapes',
    singular: 'Washi tape',
    tone: 'butter',
    blurb: 'Tearable paper tape in soft, layered prints.',
    coverProduct: 'clover-field-washi-tape',
  },
  {
    id: 'keychains',
    name: 'Keychains',
    singular: 'Keychain',
    tone: 'periwinkle',
    blurb: 'Little charms for keys, bags and pencil cases.',
    coverProduct: 'sleepy-moon-keychain',
  },
  {
    id: 'stationery',
    name: 'Stationery & more',
    singular: 'Stationery',
    tone: 'sage',
    blurb: 'Notebooks, memo pads, bookmarks, pens and pouches.',
    coverProduct: 'meadow-walk-notebook',
  },
];
