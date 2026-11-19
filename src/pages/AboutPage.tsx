import { Link } from 'react-router';
import { site } from '../config/site.ts';
import { categories } from '../lib/catalog.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { Band } from '../components/layout/Band.tsx';
import { StickerSheet } from '../components/product/StickerSheet.tsx';

// SAMPLE COPY: this story is a placeholder in RÜI's voice. Replace it with the owner's own words.
const BELIEFS = [
  'Designs you will want to keep, not only use.',
  'Colors borrowed from mornings, meadows and dusk.',
  'Ordering that feels like talking to a friend, because it happens in a chat.',
];

export default function AboutPage() {
  useDocumentMeta({ title: 'Our story', description: `${site.name} is a stationery and lifestyle shop for people who still write things down.` });
  return (
    <>
      <PageBanner title="A small shop for paper daydreams" lead={`${site.name} makes stationery and little lifestyle pieces for people who still write things down.`}>
        {site.demoMode && <p className="tag tone-ivory mt-6 whitespace-normal border border-dashed border-ink-2 leading-snug">Sample story: the owner’s own words go here before launch.</p>}
      </PageBanner>

      <section aria-labelledby="why-title" className="page grid gap-12 pt-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="why-title" className="font-display text-section">
            Why paper
          </h2>
          <div className="mt-6 max-w-[58ch] space-y-4 text-[1.0625rem]">
            <p>Small things carry a lot. A sticker on a letter, a strip of tape around a photo, a charm on a bag that a friend gave you.</p>
            <p>
              {site.name} makes those small things with soft colors and gentle drawings, so a page, a desk or a gift feels a little more like a good afternoon.
            </p>
          </div>
        </div>
        <StickerSheet
          slugs={['fruit-stand-sticker-sheet', 'pressed-petals-washi-set', 'cloud-puff-keychain', 'star-chart-bookmarks', 'pen-pal-letter-set', 'meadow-butterfly-keychain']}
          label="Small things from the shop"
          className="lg:col-span-7"
        />
      </section>

      <section aria-labelledby="make-title" className="page pt-[var(--spacing-section)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="make-title" className="font-display text-section lg:col-span-4">
            What we make
          </h2>
          <ul className="divide-y divide-cut border-y border-cut lg:col-span-8">
            {categories.map((c) => (
              <li key={c.id} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_13rem] sm:items-center sm:gap-6">
                <h3 className="flex items-center gap-3 font-display text-title">
                  <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-full ring-2 ring-ivory tone-${c.tone}`} />
                  {c.name}
                </h3>
                <p className="text-ink-2">{c.blurb}</p>
                <Link to={`/shop/${c.id}`} viewTransition className="text-link inline-flex min-h-11 items-center whitespace-nowrap">
                  Shop {c.name.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The page is printed on butter, so this part of the sheet switches to sage. */}
      <Band tone="sage" aria-labelledby="care-title" className="my-[var(--spacing-section)] py-[var(--spacing-section)]">
        <div className="page">
          <h2 id="care-title" className="font-display text-section">
            What we care about
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {BELIEFS.map((b) => (
              <li key={b} className="max-w-[26ch] border-t-2 border-cut pt-6 font-display text-[1.625rem] leading-snug">
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-16 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t-2 border-cut pt-10">
            <h2 id="visit-title" className="max-w-[20ch] font-display text-section">
              Find something to keep
            </h2>
            <div className="flex flex-wrap gap-3">
          <Link to="/shop" viewTransition className="btn btn-primary">
            Browse the catalog
          </Link>
          <Link to="/contact" viewTransition className="btn">
            Say hello
          </Link>
            </div>
          </div>
        </div>
      </Band>
    </>
  );
}
