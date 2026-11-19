/** The official RÜI palette names. CSS resolves each to its exact hex token. */
export type Tone = 'butter' | 'periwinkle' | 'sage' | 'peach' | 'ivory';

export type Availability = 'in-stock' | 'low-stock' | 'sold-out' | 'preorder';

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariant {
  /** URL-safe id, used in `?v=` links. Keep it stable once shared. */
  id: string;
  /** Shown to customers and written into the order message. */
  name: string;
  /** Optional color chip shown on the picker. */
  swatch?: Tone;
  /** Overrides the product price for this variant. */
  price?: number;
  /** Overrides the product availability for this variant. */
  availability?: Availability;
  /** Main photo for this variant, shown first in the gallery. */
  image?: ProductImage;
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  /** Item number, shown as "No. 001" and written into order messages. */
  sku: string;
  name: string;
  category: string;
  collection?: string;
  /** Price in whole currency units (see `site.currency`). */
  price: number;
  availability: Availability;
  /** One short line for cards and search previews. */
  summary: string;
  description: string;
  details: ProductDetail[];
  /** Name of the choice, e.g. "Colorway" or "Finish". */
  variantLabel?: string;
  variants?: ProductVariant[];
  /** Gallery photos. The first one is the card photo. */
  images: ProductImage[];
  /** Optional transparent cut-out used in painted scenes. */
  cutout?: string;
  featured?: boolean;
  isNew?: boolean;
  /** ISO date, used for "Newest" sorting. */
  addedAt: string;
  tags?: string[];
  /** Mock catalog entry. Shows a "Sample" label until replaced. */
  sample?: boolean;
}

export interface Category {
  id: string;
  name: string;
  /** Singular label used in breadcrumbs and cards. */
  singular: string;
  tone: Exclude<Tone, 'ivory'>;
  blurb: string;
  /** Product slug whose cut-out represents the category. */
  coverProduct: string;
}

export interface Collection {
  id: string;
  name: string;
  tone: Exclude<Tone, 'ivory'>;
  blurb: string;
}

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name';
