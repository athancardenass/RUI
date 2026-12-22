import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { site } from '../../config/site.ts';
import { getProduct } from '../../lib/catalog.ts';
import { orderLinks, profileLinks } from '../../lib/order.ts';
import { Band } from '../layout/Band.tsx';
import { Price } from '../ui/Price.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { Peel } from '../journal/Peel.tsx';
import { Stick } from '../journal/Stick.tsx';
import { Tape, type TapePrint } from '../journal/Tape.tsx';
import { TickBox } from '../journal/Scribble.tsx';

// Each picture is put down like a print in a journal: its own tilt, its own strip of tape.
const TILT = [-3, 2, -2];
const TAPE: TapePrint[] = ['dots', 'candy', 'stripes'];
const CAPTION = ['Pick one', 'Message us', 'We reply'];
const BUBBLE = 'absolute bg-ivory shadow-sticker';
const POP = { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' } as const;
const wait = (ms: number, timers: number[]) => new Promise<void>((done) => timers.push(window.setTimeout(done, ms)));

const centerOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2, r.width] as const;
};

/**
 * How to order, as one story told by a sticker. A small sheet holds the pieces and the duck's empty outline;
 * the duck's corner comes up, it leaves its outline behind, flies over in an arc and is pressed into the
 * message, the message pops up, then the reply pops up and its box is ticked. It plays once, when most of the
 * row is in view. The duck lives in the message card: to start, it is moved onto its outline (both are
 * measured once, then it animates back to zero), so the finished state is plain layout and nothing depends on
 * the animation. Under reduced motion the finished state is simply there.
 */
export function HowToOrder() {
  const reduce = useReducedMotion() ?? false;
  const duck = getProduct('ducky-sticker');
  const row = useRef<HTMLOListElement>(null);
  const outline = useRef<HTMLSpanElement>(null);
  const flyer = useRef<HTMLSpanElement>(null);
  const message = useRef<HTMLSpanElement>(null);
  const reply = useRef<HTMLSpanElement>(null);
  // 0: the sheet only, 1: the message is up, 2: the reply is up, 3: its box is ticked.
  const [step, setStep] = useState(reduce ? 3 : 0);
  const [lifted, setLifted] = useState(false);
  const [started, setStarted] = useState(reduce);

  useEffect(() => {
    const list = row.current;
    const ghost = outline.current;
    const fly = flyer.current;
    const msg = message.current;
    const rep = reply.current;
    if (reduce || !list || !ghost || !fly || !msg || !rep) return;
    const timers: number[] = [];
    const anims: Animation[] = [];
    let live = true;

    async function play() {
      // The prints are put down first.
      await wait(900, timers);
      if (!live || !ghost || !fly || !msg || !rep) return;
      // Measure the outline and the duck's place once; the first guess is corrected once for the tilt of the cards.
      const [gx, gy, gw] = centerOf(ghost);
      const [dx0, dy0, dw] = centerOf(fly);
      let dx = gx - dx0;
      let dy = gy - dy0;
      const s0 = gw / dw;
      fly.style.translate = `${dx}px ${dy}px`;
      fly.style.scale = String(s0);
      const [cx, cy] = centerOf(fly);
      dx += gx - cx;
      dy += gy - cy;
      fly.style.translate = `${dx}px ${dy}px`;
      setStarted(true);
      setLifted(true);
      anims.push(fly.animate({ opacity: [0, 1] }, { duration: 140, fill: 'backwards' }));
      await wait(500, timers);
      if (!live) return;

      // Off the sheet, over in an arc, pressed into the message as it pops up.
      fly.classList.add('peel-flying');
      anims.push(msg.animate({ scale: [0.6, 1.05, 1], opacity: [0, 1, 1] }, POP));
      setStep(1);
      const flight = fly.animate(
        [
          { translate: `${dx}px ${dy}px`, scale: s0, rotate: '0deg' },
          { translate: `${dx * 0.5}px ${dy * 0.5 - 70}px`, scale: 1.3, rotate: '8deg', offset: 0.5 },
          { translate: '0px 0px', scale: 1.12, rotate: '0deg' },
        ],
        { duration: 700, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards' },
      );
      anims.push(flight);
      await wait(700, timers);
      if (!live) return;
      fly.style.translate = '';
      fly.style.scale = '';
      flight.cancel();
      fly.classList.remove('peel-flying');
      setLifted(false);
      anims.push(fly.animate({ scale: [1.12, 0.97, 1] }, { duration: 300, easing: 'ease-out' }));
      anims.push(msg.animate({ scale: [1, 0.97, 1] }, { duration: 260, easing: 'ease-out' }));

      // The reply, and its box ticked.
      await wait(620, timers);
      if (!live) return;
      anims.push(rep.animate({ scale: [0.5, 1.06, 1], rotate: ['-4deg', '1deg', '0deg'], opacity: [0, 1, 1] }, POP));
      setStep(2);
      await wait(260, timers);
      if (live) setStep(3);
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        void play();
      },
      { threshold: 0.6 },
    );
    io.observe(list);
    return () => {
      live = false;
      io.disconnect();
      timers.forEach(window.clearTimeout);
      anims.forEach((a) => a.cancel());
    };
  }, [reduce]);

  const hello = orderLinks(site.social, `${site.orderGreeting} I have a question.`);
  const profiles = profileLinks(site.social);
  const buttons = [
    { key: 'messenger' as const, href: hello.messenger.href, primary: true },
    { key: 'instagram' as const, href: profiles.instagram.href, primary: false },
    { key: 'facebook' as const, href: profiles.facebook.href, primary: false },
  ];
  const sheet = ['flower-frog-sticker', 'apple-cat-sticker', 'star-egg-sticker'].map((slug) => getProduct(slug)?.cutout);
  const duckArt = duck?.cutout;

  const pictures = [
    // Pick one: a small sheet of stickers, and the duck's empty outline.
    <span key="sheet" className="paper absolute inset-[9%] rotate-[1.5deg] rounded-xl shadow-sticker">
      {[
        { at: 'left-[6%] top-[6%] w-[42%]', tilt: -6 },
        { at: 'left-[54%] top-[4%] w-[39%]', tilt: 7 },
        { at: 'left-[57%] top-[58%] w-[37%]', tilt: -5 },
      ].map(({ at, tilt }, i) =>
        sheet[i] ? (
          <span key={i} className={`absolute ${at}`}>
            <Peel src={sheet[i]} snug tilt={tilt} className="w-full" />
          </span>
        ) : null,
      )}
      {duckArt && <span ref={outline} className="peel-ghost left-[3%] top-[58%] block aspect-[1000/558] w-[56%]" style={{ ['--art' as string]: `url("${duckArt}")` }} />}
    </span>,
    // Message us: what the customer writes, with the duck stuck in it.
    <>
      <span ref={message} className={`${BUBBLE} left-[8%] right-[8%] top-[12%] bottom-[14%] rounded-[14px_14px_4px_14px] p-[9%_10%] ${step >= 1 ? '' : 'opacity-0'}`}>
        <span className="block font-hand text-[clamp(0.8125rem,1.9vw,1.75rem)] leading-none">{site.orderGreeting}</span>
      </span>
      {duckArt && (
        <span ref={flyer} className={`absolute bottom-[20%] right-[14%] w-[52%] ${started ? '' : 'opacity-0'}`}>
          <Peel src={duckArt} snug tilt={3} corner={[-0.9, -0.4]} lifted={lifted} className="w-full" />
        </span>
      )}
    </>,
    // We reply: the shop's answer, a ticked box and the price.
    <span ref={reply} className={`${BUBBLE} left-[8%] right-[10%] top-[26%] bottom-[28%] flex origin-bottom-left items-center justify-center gap-[9%] rounded-[14px_14px_14px_4px] ${step >= 2 ? '' : 'opacity-0'}`}>
      <TickBox when={step >= 3} className="h-auto w-[34%]" />
      {duck && (
        <span className="font-hand text-[clamp(0.8125rem,1.9vw,1.75rem)] leading-none">
          <Price product={duck} />
        </span>
      )}
    </span>,
  ];
  const tones = ['butter', 'periwinkle', 'sage'];

  return (
    <Band tone="peach" id="how-to-order" aria-labelledby="order-title" className="mb-[var(--spacing-section)] scroll-mt-24 py-[var(--spacing-section)]">
      <div className="grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-9 px-4 sm:px-[clamp(1.25rem,4vw,4rem)] lg:grid-cols-12">
        <h2 id="order-title" className="text-section lg:col-span-4 lg:row-start-1 lg:self-end">
          How to order
        </h2>
        <ol ref={row} className="grid grid-cols-3 gap-[clamp(0.875rem,2.4vw,2.125rem)] lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          {CAPTION.map((caption, i) => (
            <li key={caption} className="min-w-0">
              <div aria-hidden="true" className="pt-3">
                <Stick delay={i * 0.12} tilt={TILT[i]} className="relative">
                  <div className={`relative aspect-square rounded-lg shadow-sticker ring-[5px] ring-ivory tone-${tones[i]}`}>{pictures[i]}</div>
                  <Tape print={TAPE[i]} delay={0.45 + i * 0.12} className="absolute -top-3 left-1/2 h-5 w-[44%] -translate-x-1/2 -rotate-3" />
                </Stick>
              </div>
              <p className="mt-4 whitespace-nowrap text-center font-hand text-[clamp(0.8125rem,1.8vw,1.625rem)] leading-tight">{caption}</p>
            </li>
          ))}
        </ol>
        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:row-start-2 lg:max-w-[19rem] lg:grid-cols-1 lg:self-start">
          {buttons.map(({ key, href, primary }) => {
            const Icon = PLATFORM_ICON[key];
            return (
              <li key={key}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={`btn w-full ${primary ? 'btn-primary' : ''}`}>
                  <Icon />
                  {PLATFORM_NAME[key]}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Band>
  );
}
