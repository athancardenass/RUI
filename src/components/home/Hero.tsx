import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { m } from 'motion/react';
import { site } from '../../config/site.ts';
import type { Product, Tone } from '../../types/catalog.ts';
import { categories, getCategory, getProduct, products } from '../../lib/catalog.ts';
import { claimPhotoTransition } from '../../lib/viewTransition.ts';
import { useMediaQuery } from '../../hooks/useMediaQuery.ts';
import { useLoopControl } from '../motion/useLoopControl.ts';
import { LoopToggle } from '../motion/LoopToggle.tsx';
import { Tape, type TapePrint } from '../journal/Tape.tsx';
import { Arrow } from '../journal/Scribble.tsx';
import { SpineRings, TopRings } from '../journal/Rings.tsx';

const EASE = [0.16, 1, 0.3, 1] as const;
// A page turn eases in and out, so the reader sees the page lift, travel and land.
const TURN = [0.65, 0, 0.35, 1] as const;

interface Placed {
  product: Product;
  /** Where the piece sits: a share of the page's collage area. */
  box: string;
  /** The tilt it comes to rest at, in degrees. */
  tilt: number;
}

// The first page and the stickers' own page: the shop's stickers, placed by hand. The two long ones go down
// first, so the empty corners of their cutouts lie under the others and never take their clicks.
const PLACED: Record<string, { slug: string; box: string; tilt: number }[]> = {
  all: [
    { slug: 'cat-drated-sticker', box: 'left-[-2%] top-[29%] w-[58%]', tilt: -4 },
    { slug: 'ducky-sticker', box: 'left-[49%] top-[38%] w-[50%]', tilt: 3 },
    { slug: 'flower-frog-sticker', box: 'left-[-4%] top-[-8%] w-[48%]', tilt: -6 },
    { slug: 'apple-cat-sticker', box: 'left-[55%] top-[-7%] w-[46%]', tilt: 7 },
    { slug: 'star-egg-sticker', box: 'left-[33%] top-[22%] w-[35%]', tilt: -8 },
  ],
  stickers: [
    { slug: 'cat-drated-sticker', box: 'left-[1%] top-[22%] w-[50%]', tilt: -3 },
    { slug: 'ducky-sticker', box: 'left-[51%] top-[23%] w-[46%]', tilt: 4 },
    { slug: 'apple-cat-sticker', box: 'left-[-5%] top-[-11%] w-[36%]', tilt: -6 },
    { slug: 'flower-frog-sticker', box: 'left-[30%] top-[-15%] w-[34%]', tilt: 5 },
    { slug: 'star-egg-sticker', box: 'left-[67%] top-[-7%] w-[30%]', tilt: 8 },
  ],
};
// Any other shelf's page: its first four pieces in a loose row.
const ROW = [
  { box: 'left-[-4%] top-[2%] w-[33%]', tilt: -5 },
  { box: 'left-[21%] top-[20%] w-[33%]', tilt: 4 },
  { box: 'left-[46%] top-[-2%] w-[33%]', tilt: -3 },
  { box: 'left-[71%] top-[18%] w-[33%]', tilt: 6 },
];
// The strip of washi on a shelf's page takes a print in that shelf's color.
const PRINT: Record<Tone, TapePrint> = { peach: 'stripes', butter: 'candy', periwinkle: 'dots', sage: 'check', ivory: 'dots' };
// The bookmarks, in page order: the first page, then one per shelf.
const MARKS: { id: string; name: string; tone: Tone }[] = [{ id: 'all', name: 'Everything', tone: 'ivory' }, ...categories.map(({ id, name, tone }) => ({ id, name, tone }))];
const at = (page: string) => MARKS.findIndex((mk) => mk.id === page);
// Beside the sketchpad the tabs are short, so all five fit down its edge; each page's heading names the shelf in full.
const SHORT: Record<string, string> = { all: 'All', 'washi-tapes': 'Washi', keychains: 'Keychains', stationery: 'Stationery' };

function piecesFor(page: string): Placed[] {
  if (PLACED[page]) {
    return PLACED[page].flatMap(({ slug, box, tilt }) => {
      const product = getProduct(slug);
      return product ? [{ product, box, tilt }] : [];
    });
  }
  return products
    .filter((p) => p.category === page)
    .slice(0, ROW.length)
    .map((product, i) => ({ product, ...ROW[i] }));
}

/** One piece on a page: it is put down on arrival, and lifts a corner when its turn comes. */
function Piece({ placed, i, start, settled, lifted, reduce, eager }: { placed: Placed; i: number; start: number; settled: boolean; lifted: boolean; reduce: boolean; eager: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const { product, box, tilt } = placed;
  return (
    <li className={`pointer-events-none absolute grid aspect-[4/5] items-center ${box}`}>
      <m.div
        className="pointer-events-auto"
        initial={reduce ? false : { opacity: 0, y: -36, scale: 1.16, rotate: tilt * 2.4 }}
        animate={lifted ? { opacity: 1, y: -12, scale: 1.05, rotate: tilt - 4 } : { opacity: 1, y: 0, scale: 1, rotate: tilt }}
        transition={{ duration: 0.6, ease: EASE, delay: settled ? 0 : start + i * 0.12 }}
      >
        <Link to={`/products/${product.slug}`} viewTransition onClick={() => claimPhotoTransition(ref.current)} aria-label={product.name} className="peel block rounded-card">
          <span className="sticker">
            <img ref={ref} src={product.cutout ?? product.images[0].src} alt="" width={800} height={1000} fetchPriority={eager && i < 3 ? 'high' : 'auto'} className="w-full" />
          </span>
        </Link>
      </m.div>
    </li>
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
 * put down one by one; on the open page a piece lifts a corner now and then.
 */
function Leaf({ sheet, top, flow, wide, reduce, running, held, onToggle, onDone }: LeafProps) {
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
      drop = window.setTimeout(() => setLift(-1), 1100);
    }, 3200);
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
      className={`paper isolate flex h-full origin-top flex-col justify-center overflow-hidden p-[clamp(1.25rem,3.4vw,3rem)] [backface-visibility:hidden] max-lg:min-h-[26rem] max-lg:rounded-page lg:origin-left lg:rounded-r-page lg:border-l lg:border-rule ${flow ? 'relative' : 'absolute inset-0'}`}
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
          className="pointer-events-none absolute inset-0 z-20 bg-linear-to-b from-transparent to-ink/30 lg:bg-linear-to-r"
          initial={{ opacity: motion === 'in' ? 1 : 0 }}
          animate={{ opacity: motion === 'out' ? 1 : 0 }}
          transition={{ ...turn, delay: id === 0 ? 0.12 : 0 }}
        />
      )}
      {shelf && (
        <div className="relative z-10">
          <p className="flex flex-wrap items-baseline gap-x-4">
            <span className="font-display text-[clamp(1.75rem,2vw+1rem,2.75rem)] font-semibold leading-[1.1]">{shelf.name}</span>
            <span className="num font-hand text-xl">{count} pieces</span>
          </p>
          <p className="mt-2 max-w-[36ch] text-ink-2 max-sm:hidden">{shelf.blurb}</p>
        </div>
      )}
      <div className={`relative w-full max-lg:mx-auto max-lg:max-w-[30rem] ${shelf ? 'mt-[3%] aspect-[10/5.6]' : 'aspect-[10/9]'}`}>
        <Tape now wide print={PRINT[shelf?.tone ?? 'ivory']} delay={start - 0.3} className={`absolute -inset-x-[14%] -rotate-3 ${shelf ? 'top-[50%] h-[20%]' : 'top-[58%] h-[13%]'}`} />
        <ul aria-label={shelf ? `A few ${shelf.name.toLowerCase()}` : 'A few pieces from the shop'} className="absolute inset-0">
          {pieces.map((placed, i) => (
            <Piece key={placed.product.slug} placed={placed} i={i} start={start} settled={settled} lifted={lift === i} reduce={reduce} eager={id === 0} />
          ))}
        </ul>
      </div>
      {shelf && (
        <Link to={`/shop/${shelf.id}`} viewTransition className="btn relative z-10 mt-[5%] self-start">
          Shop {shelf.name.toLowerCase()}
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
          {wide ? mark.name : (SHORT[mark.id] ?? mark.name)}
        </button>
      ))}
    </div>
  );

  // The words: the left page of the spread from lg; below lg they sit on the desk above the pad.
  const copy = (
    <div className={wide ? 'px-[clamp(1.25rem,5.2vw,4.75rem)] py-[clamp(2.5rem,5vw,4.5rem)]' : 'pb-9 pt-2'}>
      <h1 id="hero-title" className="max-w-[14ch] text-display tracking-[-0.02em]">
        {words.slice(0, -2).join(' ')} <span className="swipe swipe-draw whitespace-nowrap">{words.slice(-2).join(' ')}</span>
      </h1>
      <p className="mt-5 max-w-[30ch] text-lead sm:mt-6">Pick your favorites, then send us a message to order.</p>
      <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
        <Link to="/shop" viewTransition className="btn btn-primary">
          Shop the catalog
        </Link>
        <a href="#how-to-order" className="btn max-sm:hidden">
          How ordering works
        </a>
      </div>
      <p aria-hidden="true" className="mt-10 hidden items-center gap-3 whitespace-nowrap font-hand text-2xl xl:flex">
        Peel a piece to open it
        <Arrow delay={wide ? 2 : 1.4} />
      </p>
    </div>
  );

  return (
    <section aria-labelledby="hero-title" className="page pb-2 pt-8 sm:pt-9 lg:pb-10">
      {!wide && copy}
      <div ref={box} {...loop.bind} className="relative mr-9 lg:mr-0 xl:mr-11">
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
