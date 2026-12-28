/** The official RÜI palette names. CSS resolves each to its exact hex token. */
export type Tone = 'butter' | 'periwinkle' | 'sage' | 'peach' | 'ivory';

export type Availability = 'in-stock' | 'low-stock' | 'sold-out' | 'preorder';

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  /** Item number, shown as "No. 021" and written into order messages. */
  sku: string;
  name: string;
  /** Flat colour band behind this sticker on its own page. */
  tone: Exclude<Tone, 'ivory'>;
  /** Price in whole currency units (see `site.currency`). */
  price: number;
  availability: Availability;
  /** One short line for product pages and meta descriptions. */
  summary: string;
  details: ProductDetail[];
  /** Product photos. The first one is the card photo. */
  images: ProductImage[];
  /** Transparent die-cut art used by Peel. */
  cutout?: string;
  addedAt: string;
}
