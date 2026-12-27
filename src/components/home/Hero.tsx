import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { m } from 'motion/react';
import { site } from '../../config/site.ts';
import type { Product, Tone } from '../../types/catalog.ts';
import { categories, getCategory, getProduct, products, shortName } from '../../lib/catalog.ts';
import { formatPrice } from '../../lib/format.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { useMediaQuery } from '../../hooks/useMediaQuery.ts';
import { useLoopControl } from '../motion/useLoopControl.ts';
import { LoopToggle } from '../motion/LoopToggle.tsx';
import { Tape, type TapePrint } from '../journal/Tape.tsx';
import { Peel } from '../journal/Peel.tsx';
import { Arrow } from '../journal/Scribble.tsx';
import { SpineRings, TopRings } from '../journal/Rings.tsx';

// A page turn eases in and out, so the reader sees the page lift, travel and land.
export const TURN = [0.65, 0, 0.35, 1] as const;

interface Placed {
  product: Product;
  /** Where the piece sits: a share of the page's collage area, tight around the art. */
  box: string;
  /** The tilt it comes to rest at, in degrees. */
  tilt: number;
  /** The corner that lifts by itself, as a direction from the middle. */
  corner?: [number, number];
  /** Peeled off, it leaves its outline on the page with its name and price. */
  under: boolean;
}

// The first page and the stickers' own page: the shop's stickers, placed by hand. The duck is not on the first
// page: it sleeps on the headline.
const PLACED: Record<string, { slug: string; box: string; tilt: number; corner?: [number, number] }[]> = {
  all: [
    { slug: 'cat-drated-sticker', box: 'left-[-3%] top-[50%] w-[78%]', tilt: -4, corner: [0.86, 0.5] },
    { slug: 'flower-frog-sticker', box: 'left-[-3%] top-[-9%] w-[55%]', tilt: -6, corner: [-0.7, -0.7] },
    { slug: 'apple-cat-sticker', box: 'left-[53%] top-[-10%] w-[52%]', tilt: 7, corner: [0.7, 0.7] },
    { slug: 'star-egg-sticker', box: 'left-[65%] top-[54%] w-[42%]', tilt: -8, corner: [0.8, 0.6] },
  ],
  stickers: [
    { slug: 'cat-drated-sticker', box: 'left-[-3%] top-[2%] w-[49%]', tilt: -3 },
    { slug: 'ducky-sticker', box: 'left-[1%] top-[58%] w-[43%]', tilt: 4 },
    { slug: 'apple-cat-sticker', box: 'left-[42%] top-[19%] w-[35%]', tilt: -4 },
    { slug: 'flower-frog-sticker', box: 'left-[70%] top-[-5%] w-[32%]', tilt: 6 },
    { slug: 'star-egg-sticker', box: 'left-[73%] top-[53%] w-[28%]', tilt: -7 },
  ],
};
// Any other shelf's page: its first four pieces in a loose row.
const ROW = [
  { box: 'left-[0%] top-[14%] w-[25%]', tilt: -5 },
  { box: 'left-[25%] top-[32%] w-[25%]', tilt: 4 },
  { box: 'left-[50%] top-[10%] w-[25%]', tilt: -3 },
  { box: 'left-[75%] top-[30%] w-[25%]', tilt: 6 },
];
// The strip of washi on a shelf's page takes a print in that shelf's color.
const PRINT: Record<Tone, TapePrint> = { peach: 'stripes', butter: 'candy', periwinkle: 'dots', sage: 'check', ivory: 'dots' };
// The bookmarks, in page order: the first page, then one per shelf.
const MARKS: { id: string; name: string; tone: Tone }[] = [{ id: 'all', name: 'All', tone: 'ivory' }, ...categories.map(({ id, name, tone }) => ({ id, name, tone }))];
const at = (page: string) => MARKS.findIndex((mk) => mk.id === page);

function piecesFor(page: string): Placed[] {
  if (PLACED[page]) {
    return PLACED[page].flatMap(({ slug, ...rest }) => {
      const product = getProduct(slug);
      return product ? [{ product, under: page === 'all', ...rest }] : [];
    });
  }
  return products
    .filter((p) => p.category === page)
    .slice(0, ROW.length)
    .map((product, i) => ({ product, under: false, ...ROW[i] }));
}

/** One piece on a page: a loose sticker. It is put down on arrival, lifts a corner when its turn comes and goes home when the page turns. */
function Piece({ placed, i, start, lifted, home, eager }: { placed: Placed; i: number; start: number; lifted: boolean; home: number; eager: boolean }) {
  const art = useRef<HTMLSpanElement>(null);
  const { product, box, tilt, corner, under } = placed;
  return (
    <li className={`absolute ${box}`}>
      <Link
        to={`/products/${product.slug}`}
        viewTransition
        draggable={false}
        onClick={() => claimPhotoTransition(art.current, product)}
        aria-label={`${product.name}, ${formatPrice(product.price)}`}
        className="peel block rounded-card"
      >
        <Peel
          src={product.cutout ?? product.images[0].src}
          snug
          loose
          eager={eager}
          arrive={start + i * 0.12}
          tilt={tilt}
          corner={corner}
          lifted={lifted}
          home={home}
          artRef={art}
          under={
            under ? (
              <>
                {shortName(product)}
                <br />
                {formatPrice(product.price)}
              </>
            ) : undefined
          }
          className="w-full"
        />
      </Link>
    </li>
  );
}

/**
 * The duck sleeps on the headline's last two words. Its place is in em, against the headline's own font
 * size, so it stays put at every width. It breathes while the loop runs, and can be pulled off like the rest:
 * it lies above the right page and the pad (z 10), under the spine rings.
 */
function Duck({ home, running }: { home: number; running: boolean }) {
  const art = useRef<HTMLSpanElement>(null);
  const product = getProduct('ducky-sticker');
  if (!product) return null;
  return (
    <Link
      to={`/products/${product.slug}`}
      viewTransition
      draggable={false}
      onClick={() => claimPhotoTransition(art.current, product)}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
      className="peel breathe absolute z-[11] block rounded-card"
      style={{ left: '4.2em', top: '1.05em', width: '1.9em', animationPlayState: running ? 'running' : 'paused' }}
    >
      <Peel src={product.cutout ?? product.images[0].src} snug loose eager arrive={1.2} tilt={3} corner={[0.9, -0.4]} home={home} artRef={art} className="w-full" />
    </Link>
  );
}

/** A right-hand page: `in` turns onto the book, `out` turns away, `still` lies open. */
interface Sheet {
  /** `all` for the first page, else a shelf id. */
  page: string;
  id: number;
  motion: 'in' | 'out' | 'still';
  /** Seconds until its pieces start to be put down. */
  start: number;
}

interface LeafProps {
  sheet: Sheet;
  /** The page open now: the only one that can be used. */
  top: boolean;
  /** Lies in the flow and sets the height; any other page covers it or lies under it. */
  flow: boolean;
  wide: boolean;
  reduce: boolean;
  running: boolean;
  held: boolean;
  /** Changes when a page is turned: every sticker goes home. */
  home: number;
  onToggle: () => void;
  /** Called when its turn ends, so the page it covered or uncovered can go. */
  onDone: (id: number) => void;
}

/**
 * A right-hand page. From lg the book is bound at the spine, so pages turn sideways around their
 * left edge; below lg it is a pad bound at the top, so pages flip around their top edge. A page
 * turning away lifts toward the reader and goes past the binding; a page turning back comes over the
 * binding and lands. The side of a page past the binding is hidden, and each page is its own layer,
 * so nothing from the page under it shows through. Then a strip of washi unrolls and the pieces are
 * put down one by one; on the open page a piece lifts a corner now and then. A page does not clip its
 * pieces, so a sticker can be pulled off it; only the washi is cut at the page's edges.
 */
function Leaf({ sheet, top, flow, wide, reduce, running, held, home, onToggle, onDone }: LeafProps) {
  const { page, id, motion, start } = sheet;
  const shelf = getCategory(page);
  const pieces = piecesFor(page);
  const count = shelf ? products.filter((p) => p.category === shelf.id).length : 0;
  const axis = wide ? 'rotateY' : 'rotateX';
  // Past the binding: -100deg turns a spine-bound page over to the left, 100deg flips a pad page up.
  const away = wide ? -100 : 100;
  const turn = { duration: wide ? 0.95 : 0.8, ease: TURN };
  const [settled, setSettled] = useState(false);
  const [lift, setLift] = useState(-1);

  useEffect(() => {
    const t = window.setTimeout(() => setSettled(true), (start + 1.5) * 1000);
    return () => window.clearTimeout(t);
  }, [start]);

  useEffect(() => {
    if (!top || !running || !settled) return;
    let i = 0;
    let drop = 0;
    const timer = window.setInterval(() => {
      setLift(i % pieces.length);
      i += 1;
      drop = window.setTimeout(() => setLift(-1), 900);
    }, 2600);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(drop);
      setLift(-1);
    };
  }, [top, running, settled, pieces.length]);

  return (
    <m.div
      inert={!top}
      aria-hidden={top ? undefined : true}
      className={`paper isolate flex h-full origin-top flex-col justify-center p-[var(--pad)] [--pad:clamp(1.25rem,3.4vw,3rem)] [backface-visibility:hidden] max-lg:min-h-[26rem] max-lg:rounded-page lg:origin-left lg:rounded-r-page lg:border-l lg:border-rule ${flow ? 'relative' : 'absolute inset-0'}`}
      initial={motion === 'in' && !reduce ? { [axis]: away } : false}
      animate={{ [axis]: motion === 'out' ? away : 0 }}
      transition={{ ...turn, delay: id === 0 ? 0.12 : 0 }}
      onAnimationComplete={() => {
        if (motion !== 'still') onDone(id);
      }}
    >
      {/* The turning page darkens toward its free edge as it lifts, and lightens as it lands. */}
      {motion !== 'still' && !reduce && (
        <m.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-linear-to-b from-transparent to-ink/30 max-lg:rounded-page lg:rounded-r-page lg:bg-linear-to-r"
          initial={{ opacity: motion === 'in' ? 1 : 0 }}
          animate={{ opacity: motion === 'out' ? 1 : 0 }}
          transition={{ ...turn, delay: id === 0 ? 0.12 : 0 }}
        />
      )}
      {shelf && (
        <div className="relative z-10">
          <p className="font-display text-[clamp(1.75rem,2vw+1rem,2.75rem)] font-semibold leading-[1.1]">{shelf.name}</p>
        </div>
      )}
      <div className={`relative w-full max-lg:mx-auto max-lg:max-w-[30rem] ${shelf ? 'mt-[3%] aspect-[10/5.6]' : 'aspect-[10/9]'}`}>
        {/* The washi runs past the collage but is cut at the page's own edges; the stickers are not cut at all. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [clip-path:inset(-50%_calc(-1*var(--pad)))]">
          <Tape now wide print={PRINT[shelf?.tone ?? 'ivory']} delay={start - 0.3} className={`absolute -inset-x-[14%] -rotate-3 ${shelf ? 'top-[50%] h-[20%]' : 'top-[58%] h-[13%]'}`} />
        </div>
        {/* The boxes overlap, so only the stickers' own shapes take the pointer. */}
        <ul aria-label={shelf ? `A few ${shelf.name.toLowerCase()}` : 'A few pieces from the shop'} className="pointer-events-none absolute inset-0">
          {pieces.map((placed, i) => (
            <Piece key={placed.product.slug} placed={placed} i={i} start={start} lifted={lift === i} home={home} eager={id === 0 && i < 3} />
          ))}
        </ul>
      </div>
      {shelf && (
        <Link to={`/shop/${shelf.id}`} viewTransition aria-label={`See all ${count} ${shelf.name.toLowerCase()}`} className="btn num relative z-10 mt-[5%] self-start">
          See all {count}
        </Link>
      )}
      <LoopToggle held={held} onToggle={onToggle} className="absolute bottom-3 right-3 z-10" />
    </m.div>
  );
}

/**
 * The first screen: the journal lying open on the desk. The words sit on the left page. The right
 * page turns open, a strip of washi unrolls across it and the shop's pieces are put down one by one.
 * The bookmarks turn the page to a shelf: forward to a later shelf, back to an earlier one. They run
 * down the fore edge from xl and hang from the bottom edge from lg. Below lg the words sit on the desk
 * and the journal is a sketchpad bound at the top: its whole sheet flips over the rings, and the
 * bookmarks are planner tabs down its right edge. Now and then a piece lifts a corner as if
 * about to be peeled: that loop pauses off screen, on hover and focus, and with its button. Nothing
 * moves under reduced motion.
 */
export function Hero() {
  const box = useRef<HTMLDivElement>(null);
  const marks = useRef<(HTMLButtonElement | null)[]>([]);
  const seq = useRef(0);
  const [turns, setTurns] = useState(0);
  const loop = useLoopControl(box);
  const wide = useMediaQuery('(min-width: 64rem)');
  const edge = useMediaQuery('(min-width: 80rem)');
  const [page, setPage] = useState('all');
  // The pages in paint order: the first lies in the flow, a later one covers it while a turn runs.
  const [sheets, setSheets] = useState<Sheet[]>(() => [{ page: 'all', id: 0, motion: 'in', start: wide ? 1 : 0.85 }]);
  const words = site.tagline.split(' ');

  function turnTo(next: string) {
    if (next === page) return;
    const id = (seq.current += 1);
    // Turning the page puts every sticker back, the duck too.
    setTurns((t) => t + 1);
    const forward = at(next) > at(page);
    setSheets((prev) => {
      const here = prev.find((s) => s.page === page && s.motion !== 'out') ?? prev[prev.length - 1];
      if (loop.reduce) return [{ page: next, id, motion: 'still', start: 0 }];
      // Forward: the next page lies ready underneath and the open one turns away over it.
      // Back: the open one stays put and the earlier page turns back over it.
      return forward ? [{ page: next, id, motion: 'still', start: 0.5 }, { ...here, motion: 'out' }] : [{ ...here, motion: 'still' }, { page: next, id, motion: 'in', start: wide ? 1 : 0.85 }];
    });
    setPage(next);
  }

  // When a turn ends, the page that turned away goes, or the page that turned back is the only one left.
  const done = (id: number) =>
    setSheets((prev) => {
      const sheet = prev.find((s) => s.id === id);
      if (!sheet) return prev;
      if (sheet.motion === 'out') return prev.filter((s) => s.id !== id);
      if (sheet.motion === 'in') return [{ ...sheet, motion: 'still' }];
      return prev;
    });

  function onKey(e: KeyboardEvent, i: number) {
    const last = MARKS.length - 1;
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i === last ? 0 : i + 1) : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    turnTo(MARKS[next].id);
    marks.current[next]?.focus();
  }

  // From xl and below lg the tabs run down the fore edge, tucked behind the page (the pad is z 10).
  const side = edge || !wide;
  const tabs = (
    <div
      role="tablist"
      aria-label="Shelves"
      aria-orientation={side ? 'vertical' : 'horizontal'}
      className={side ? 'absolute left-full top-[6%] flex flex-col gap-1.5 xl:top-[3%]' : 'relative flex gap-2 px-5 pb-2'}
    >
      {MARKS.map((mark, i) => (
        <button
          key={mark.id}
          ref={(el) => {
            marks.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`hero-mark-${mark.id}`}
          aria-selected={mark.id === page}
          aria-controls="hero-page"
          tabIndex={mark.id === page ? 0 : -1}
          onClick={() => turnTo(mark.id)}
          onKeyDown={(e) => onKey(e, i)}
          className={`book-tab tone-${mark.tone}`}
        >
          {mark.name}
        </button>
      ))}
    </div>
  );

  // The words: the left page of the spread from lg; below lg they sit on the desk above the pad.
  const copy = (
    <div className={wide ? 'px-[clamp(1.25rem,5.2vw,4.75rem)] py-[clamp(2.5rem,5vw,4.5rem)]' : 'pb-9 pt-2'}>
      {/* Three lines at every width, and the duck lies in the gap after "for", placed in em of this font size. */}
      <div className="relative text-display">
        <h1 id="hero-title" className="max-w-[6.6em] text-display tracking-[-0.02em] [text-wrap:wrap]">
          {words.slice(0, -2).join(' ')} <span className="swipe swipe-draw whitespace-nowrap">{words.slice(-2).join(' ')}</span>
        </h1>
        <Duck home={turns} running={loop.running} />
      </div>
      <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
        <Link to="/shop" viewTransition className="btn btn-primary">
          Shop
        </Link>
      </div>
      <p aria-hidden="true" className="mt-10 hidden items-center gap-3 whitespace-nowrap font-hand text-2xl xl:flex">
        Peel one!
        <Arrow delay={wide ? 2 : 1.4} />
      </p>
    </div>
  );

  return (
    <section aria-labelledby="hero-title" data-desk {...loop.bind} className="page pb-2 pt-8 sm:pt-9 lg:pb-10">
      {!wide && copy}
      <div ref={box} className="relative mr-9 lg:mr-0 xl:mr-11">
        <div className="paper pages relative z-10 grid lg:grid-cols-2">
          <TopRings />
          {wide && copy}
          {/* Right page (the pad's sheet below lg): the open page, and while a turn runs, the page it covers or uncovers. */}
          <div
            id="hero-page"
            role="tabpanel"
            aria-labelledby={`hero-mark-${page}`}
            className="relative z-[1] [perspective:1600px] lg:[perspective:2200px]"
          >
            {sheets.map((sheet, i) => (
              <Leaf
                key={sheet.id}
                sheet={sheet}
                top={sheet.page === page && sheet.motion !== 'out'}
                flow={i === 0}
                wide={wide}
                reduce={loop.reduce}
                running={loop.running}
                held={loop.held}
                home={turns}
                onToggle={loop.toggle}
                onDone={done}
              />
            ))}
          </div>
          <SpineRings />
        </div>
        {tabs}
      </div>
    </section>
  );
}
