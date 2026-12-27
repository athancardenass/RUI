import { Link } from 'react-router';
import { site } from '../config/site.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { StickerSheet } from '../components/product/StickerSheet.tsx';

export default function AboutPage() {
  useDocumentMeta({ title: 'About', description: `${site.name} is a stationery and lifestyle shop for people who still write things down.` });
  return (
    <>
      <PageBanner title={`Hi, we’re ${site.name}`} lead="Little things for people who still write things down.">
        {site.demoMode && <p className="tag tone-ivory mt-6 border border-dashed border-ink-2">Sample story</p>}
      </PageBanner>

      <section aria-label="Our stickers" data-desk className="page pb-[var(--spacing-section)] pt-1 sm:pt-4">
        <StickerSheet slugs={['flower-frog-sticker', 'star-egg-sticker', 'apple-cat-sticker', 'cat-drated-sticker', 'ducky-sticker']} label="The owner’s five stickers" />
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link to="/shop" viewTransition className="btn btn-primary">
            Shop
          </Link>
          <Link to="/contact" viewTransition className="btn">
            Say hi
          </Link>
        </div>
      </section>
    </>
  );
}
