import { Link } from 'react-router';
import { getProduct } from '../lib/catalog.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Peel } from '../components/journal/Peel.tsx';

export default function NotFoundPage() {
  useDocumentMeta({ title: 'Not found' });
  const duck = getProduct('ducky-sticker');

  return (
    <div data-desk className="page pb-[var(--spacing-section)] pt-9 sm:pt-12">
      <h1 className="font-display text-page">Not found</h1>
      <div className="mt-10 flex flex-col items-start gap-8 sm:mt-14 sm:flex-row sm:items-center sm:gap-12">
        {duck && (
          <div className="w-48 shrink-0 sm:w-60">
            <Peel src={duck.cutout ?? duck.images[0].src} snug eager loose tilt={-3} className="w-full" />
          </div>
        )}
        <div>
          <p className="text-lead">Nothing here.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/#stickers" viewTransition className="btn btn-primary">
              Shop
            </Link>
            <Link to="/" viewTransition className="btn">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
