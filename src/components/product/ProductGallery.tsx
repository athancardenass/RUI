import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { ProductImage } from '../../types/catalog.ts';
import { landPhotoTransition } from '../../lib/viewTransition.ts';
import { Peel } from '../journal/Peel.tsx';

/**
 * The product's pictures. A sticker's lead picture is its die-cut itself, lying loose on the desk: pull it
 * off and press it down somewhere else. Every other product keeps its photos.
 */
export function ProductGallery({ images, name, sticker }: { images: ProductImage[]; name: string; sticker?: string }) {
  const [index, setIndex] = useState(0);
  const lead = images[0]?.src;
  // A new variant brings a new lead photo: show it.
  useEffect(() => setIndex(0), [lead]);
  const current = images[Math.min(index, images.length - 1)];
  if (!current) return null;
  const flat = sticker && index === 0 ? sticker : undefined;

  return (
    // On large screens the photo is sized to the viewport so the gallery stays pinned beside the order slip.
    // The shots are printed on the liner's own color, so the lead photo sits on the sheet with no frame;
    // from lg the thumbnails stand beside it so the whole gallery fits the first screen.
    <div className="md:sticky md:top-28 lg:flex lg:items-center lg:justify-center lg:gap-6">
      <div className={`relative w-full max-w-full md:aspect-[4/5] lg:h-[min(calc(100svh-15rem),56rem)] lg:w-auto lg:min-w-0 ${flat ? 'aspect-[5/4]' : 'aspect-square'}`}>
        {flat ? (
          // On a phone this cell is 5:4, so the order buttons stay on the first screen.
          <div className="absolute inset-0 grid place-items-center">
            <Peel src={flat} alt={current.alt} eager loose artRef={landPhotoTransition} className="h-[94%] md:h-auto md:w-[88%]" />
          </div>
        ) : (
          <AnimatePresence initial={false}>
            <m.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={800}
              height={1000}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex flex-wrap justify-center gap-3 sm:mt-5 sm:gap-4 lg:order-first lg:mt-0 lg:flex-col" aria-label={`${name} photos`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === index ? 'true' : undefined}
                className={`block size-12 overflow-hidden rounded-input transition-[box-shadow] duration-200 sm:size-20 ${
                  i === index ? 'shadow-sticker ring-[3px] ring-ivory' : 'hover:ring-[3px] hover:ring-ivory/70'
                }`}
              >
                <img src={img.src} alt="" width={160} height={200} loading="lazy" decoding="async" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
