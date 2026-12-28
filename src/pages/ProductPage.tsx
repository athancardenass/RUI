import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import type { Product } from '../types/catalog.ts';
import { site } from '../config/site.ts';
import { getProduct, shortName } from '../lib/catalog.ts';
import { landPhotoTransition } from '../lib/viewTransition.ts';
import { productUrl, type OrderIntent, type OrderLine } from '../lib/order.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Peel } from '../components/journal/Peel.tsx';
import { WishlistButton } from '../components/product/WishlistButton.tsx';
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
  useDocumentMeta({ title: product?.name ?? 'Not found', description: product?.summary });
  if (!product) return <NotFoundPage />;
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { availability } = product;
  const intent: OrderIntent = availability === 'sold-out' ? 'restock' : availability === 'preorder' ? 'preorder' : 'order';
  const bundleText = product.details.find((d) => d.label === 'Bundle')?.value;

  const lines = useMemo<OrderLine[]>(
    () => [
      {
        name: product.name,
        sku: product.sku,
        price: product.price,
        url: productUrl(window.location.origin, product.slug),
      },
    ],
    [product],
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.summary,
    image: product.images.map((i) => `${site.url}${i.src}`),
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      priceCurrency: site.currency.code,
      price: product.price,
      availability: SCHEMA_AVAILABILITY[availability],
      url: `${site.url}/products/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div data-desk className="page pb-[var(--spacing-section)] pt-3 sm:pt-5">
        <Link to="/#stickers" viewTransition className="text-link -ml-1 inline-flex min-h-11 items-center gap-1 no-underline">
          <ChevronLeft size={20} aria-hidden="true" />
          Stickers
        </Link>

        <div className="mt-4 grid items-center gap-8 md:mt-6 md:grid-cols-12 md:gap-10 lg:gap-14">
          <div className="grid place-items-center md:col-span-6 lg:col-span-7">
            <div className="grid h-[var(--box-h)] w-full place-items-center [--box-h:240px] sm:[--box-h:340px] lg:[--box-h:480px]">
              <Peel
                src={product.cutout ?? product.images[0].src}
                alt={product.images[0].alt}
                snug
                eager
                loose
                artRef={landPhotoTransition}
                className="w-[min(92%,calc(var(--box-h)*var(--peel-ar,1)))]"
              />
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-[clamp(2.5rem,3vw+1.25rem,4rem)] leading-[0.98]">{shortName(product)}</h1>
              <WishlistButton product={product} className="shrink-0 bg-ivory shadow-sticker hover:bg-butter" />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Price product={product} className="text-2xl font-bold" />
              {availability !== 'in-stock' && <AvailabilityTag availability={availability} />}
            </div>

            <p className="mt-3 max-w-[44ch] text-lead">{product.summary}</p>

            {bundleText && (
              <p className="mt-1">
                <Link to="/#pick" viewTransition className="text-link inline-flex min-h-11 items-center">
                  {bundleText}
                </Link>
              </p>
            )}

            <div className="mt-5">
              <OrderSlip lines={lines} intent={intent} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
