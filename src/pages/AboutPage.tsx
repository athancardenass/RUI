import { useRef } from 'react';
import { Link } from 'react-router';
import { products } from '../lib/catalog.ts';
import { claimPhotoTransition } from '../lib/viewTransition.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Peel } from '../components/journal/Peel.tsx';

const TILTS = [-5, 4, -3, 5, -4] as const;

export default function AboutPage() {
  useDocumentMeta({ title: 'About', description: 'RÜI hand-drawn die-cut stickers.' });
  const artRefs = useRef<(HTMLSpanElement | null)[]>([]);

  return (
    <div data-desk className="page pb-[var(--spacing-section)] pt-9 sm:pt-12">
      <h1 className="font-display text-page">About</h1>
      <p className="mt-4 max-w-[38ch] text-lead">Five die-cut stickers, drawn by hand.</p>

      <ul aria-label="Our stickers" className="mt-10 grid grid-cols-6 items-center gap-4 sm:mt-14 sm:grid-cols-5 sm:gap-8">
        {products.map((p, i) => {
          const span = i < 3 ? 'col-span-2 sm:col-span-1' : 'col-span-3 sm:col-span-1';
          return (
            <li key={p.slug} className={`grid place-items-center ${span}`}>
              <Link
                to={`/products/${p.slug}`}
                viewTransition
                draggable={false}
                aria-label={p.name}
                onClick={() => claimPhotoTransition(artRefs.current[i] ?? null, p)}
                className="peel block w-full max-w-[10rem] rounded-card"
              >
                <Peel
                  src={p.cutout ?? p.images[0].src}
                  snug
                  eager
                  loose
                  tilt={TILTS[i % TILTS.length]}
                  artRef={(el) => {
                    artRefs.current[i] = el;
                  }}
                  className="w-full"
                />
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-wrap gap-3 sm:mt-12">
        <Link to="/#stickers" viewTransition className="btn btn-primary">
          Shop
        </Link>
        <Link to="/contact" viewTransition className="btn">
          Contact
        </Link>
      </div>
    </div>
  );
}
