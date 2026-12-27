import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import type { Product } from '../types/catalog.ts';
import { site } from '../config/site.ts';
import { availabilityOf, galleryFor, getCategory, getProduct, isSticker, priceOf, relatedProducts, shortName, variantFor } from '../lib/catalog.ts';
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
  const related = relatedProducts(product, 4);
  const intent: OrderIntent = availability === 'sold-out' ? 'restock' : availability === 'preorder' ? 'preorder' : 'order';

  const price = priceOf(product, variant);
  const lines = useMemo<OrderLine[]>(
    () => [
      {
        name: product.name,
        sku: product.sku,
        option: variant ? { label: product.variantLabel ?? 'Option', value: variant.name } : undefined,
        price,
        url: productUrl(window.location.origin, product.slug, variant?.id),
      },
    ],
    [product, variant, price],
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.summary,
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div data-desk className="page pb-[var(--spacing-section)] pt-2">
        <Link
          to={category ? `/shop/${category.id}` : '/shop'}
          viewTransition
          aria-label={`Back to ${category?.name ?? 'Shop'}`}
          className="text-link -ml-1 inline-flex min-h-11 items-center gap-1 no-underline"
        >
          <ChevronLeft size={20} aria-hidden="true" />
          {category?.name ?? 'Shop'}
        </Link>

        <div className="mt-3 grid gap-8 md:mt-5 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="md:col-span-6 lg:col-span-7">
            <ProductGallery images={images} name={product.name} sticker={isSticker(product) ? product.cutout : undefined} />
          </div>
          <div className="md:col-span-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-[clamp(2.125rem,1.6vw+1.25rem,3.25rem)] leading-[1.04]">{shortName(product)}</h1>
              <WishlistButton product={product} className="shrink-0" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Price product={product} variant={variant} className="text-2xl font-semibold" />
              <AvailabilityTag availability={availability} />
              {site.demoMode && product.sample && <span className="tag tone-ivory border border-dashed border-ink-2">Sample</span>}
            </div>
            <p className="mt-4 max-w-[52ch] text-lead">{product.summary}</p>
            {/* The details as one line of handwriting: the values only, the labels are for screen readers. */}
            <dl className="mt-2 flex flex-wrap items-center font-hand text-xl [&>div+div]:before:mx-2 [&>div+div]:before:content-['·']">
              {product.details.map((d) => (
                <div key={d.label} className="flex items-center">
                  <dt className="sr-only">{d.label}</dt>
                  <dd>
                    {isSticker(product) && d.label === 'Bundle' ? (
                      <Link to="/#envelope" viewTransition className="text-link inline-flex min-h-11 items-center font-normal">
                        {d.value}
                      </Link>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {variant && (
              <div className="mt-5">
                <VariantPicker product={product} selected={variant} onSelect={onVariant} />
              </div>
            )}

            <div className="mt-6">
              <OrderSlip lines={lines} intent={intent} />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="page pb-[var(--spacing-section)]">
          <h2 id="related-title" className="font-display text-section">
            More
          </h2>
          <ProductGrid products={related} className="mt-8" />
        </section>
      )}
    </>
  );
}
