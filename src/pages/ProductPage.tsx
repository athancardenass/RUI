import { useMemo, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import type { Product } from '../types/catalog.ts';
import { site } from '../config/site.ts';
import { availabilityOf, galleryFor, getCategory, getCollection, getProduct, priceOf, relatedProducts, variantFor } from '../lib/catalog.ts';
import { productUrl, type OrderIntent, type OrderLine } from '../lib/order.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { ProductGallery } from '../components/product/ProductGallery.tsx';
import { VariantPicker } from '../components/product/VariantPicker.tsx';
import { WishlistButton } from '../components/product/WishlistButton.tsx';
import { ProductGrid } from '../components/product/ProductCard.tsx';
import { OrderSlip } from '../components/order/OrderSlip.tsx';
import { AvailabilityTag } from '../components/ui/AvailabilityTag.tsx';
import { Price } from '../components/ui/Price.tsx';
import NotFoundPage from './NotFoundPage.tsx';

const SCHEMA_AVAILABILITY = {
  'in-stock': 'https://schema.org/InStock',
  'low-stock': 'https://schema.org/LimitedAvailability',
  'sold-out': 'https://schema.org/OutOfStock',
  preorder: 'https://schema.org/PreOrder',
} as const;

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProduct(slug);
  const [params, setParams] = useSearchParams();
  useDocumentMeta({ title: product?.name ?? 'Page not found', description: product?.summary });
  if (!product) return <NotFoundPage />;

  const selectVariant = (id: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('v', id);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  return <ProductView key={product.slug} product={product} variantId={params.get('v')} onVariant={selectVariant} />;
}

function ProductView({ product, variantId, onVariant }: { product: Product; variantId: string | null; onVariant: (id: string) => void }) {
  const variant = variantFor(product, variantId);
  const availability = availabilityOf(product, variant);
  const images = galleryFor(product, variant);
  const category = getCategory(product.category);
  const collection = getCollection(product.collection);
  const related = relatedProducts(product, 4);
  const intent: OrderIntent = availability === 'sold-out' ? 'restock' : availability === 'preorder' ? 'preorder' : 'order';

  const lines = useMemo<OrderLine[]>(
    () => [
      {
        name: product.name,
        sku: product.sku,
        option: variant ? { label: product.variantLabel ?? 'Option', value: variant.name } : undefined,
        url: productUrl(window.location.origin, product.slug, variant?.id),
      },
    ],
    [product, variant],
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: images.map((i) => `${site.url}${i.src}`),
    category: category?.name,
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      priceCurrency: site.currency.code,
      price: priceOf(product, variant),
      availability: SCHEMA_AVAILABILITY[availability],
      url: `${site.url}/products/${product.slug}`,
    },
  };

  const facts: { label: string; value: ReactNode }[] = [
    ...product.details,
    { label: 'Item no.', value: product.sku },
    ...(collection ? [{ label: 'Collection', value: <Link to={`/shop?collection=${collection.id}`} viewTransition className="text-link -my-2.5 inline-flex min-h-11 items-center">{collection.name}</Link> }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="page pb-[var(--spacing-section)] pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-ink-2">
            <li>
              <Link to="/shop" viewTransition className="text-link inline-flex min-h-11 items-center">
                Shop
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={`/shop/${category.id}`} viewTransition className="text-link inline-flex min-h-11 items-center">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="md:col-span-6 lg:col-span-7">
            <ProductGallery images={images} name={product.name} />
          </div>
          <div className="md:col-span-6 lg:col-span-5">
            <h1 className="font-display text-[clamp(2.125rem,1.6vw+1.25rem,3.25rem)] leading-[1.04]">{product.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Price product={product} variant={variant} className="text-2xl font-semibold" />
              <AvailabilityTag availability={availability} />
              {site.demoMode && product.sample && <span className="tag tone-ivory border border-dashed border-ink-2">Sample product</span>}
            </div>
            <p className="mt-5 max-w-[52ch] text-lead">{product.description}</p>

            {variant && (
              <div className="mt-6">
                <VariantPicker product={product} selected={variant} onSelect={onVariant} />
              </div>
            )}

            <div className="mt-7">
              <OrderSlip lines={lines} intent={intent} />
            </div>

            <WishlistButton product={product} look="full" className="mt-6 w-full sm:w-auto" />

            <dl className="mt-10 divide-y divide-cut border-y border-cut">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-ink-2">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="page pb-[var(--spacing-section)]">
          <h2 id="related-title" className="font-display text-section">
            On the same page
          </h2>
          <ProductGrid products={related} className="mt-12" />
        </section>
      )}
    </>
  );
}
