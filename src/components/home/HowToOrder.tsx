import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, m, useInView } from 'motion/react';
import { getProduct } from '../../lib/catalog.ts';
import { useMediaQuery } from '../../hooks/useMediaQuery.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { site } from '../../config/site.ts';
import { Tape } from '../journal/Tape.tsx';
import { TickBox } from '../journal/Scribble.tsx';

const STEPS = [
  { title: 'Pick your favorites', text: 'Choose a colorway or finish. Your order note writes itself.' },
  { title: 'Send it in a chat', text: 'Messenger fills it in. Instagram and Facebook get a copy to paste.' },
  { title: 'We confirm in the chat', text: 'We reply with stock, total and delivery. Payment never happens here.' },
];

function Step({ index, title, text, onActive }: { index: number; title: string; text: string; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  return (
    <li ref={ref} className="flex gap-5 py-5">
      <TickBox delay={0.15} className="mt-0.5 shrink-0" />
      <div>
        <h3 className="text-title">{title}</h3>
        <p className="mt-2 max-w-[36ch]">{text}</p>
      </div>
    </li>
  );
}

/** An example order note, taped to the page. Not interactive: the real one lives on each product page. */
function DemoSlip({ step }: { step: number }) {
  const p = getProduct('clover-field-washi-tape');
  if (!p) return null;
  return (
    <figure className="stock relative mx-auto max-w-[27rem] -rotate-1 p-6 sm:p-8">
      <Tape print="dots" className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-2" />
      <figcaption className="font-hand text-lg">Example order note</figcaption>
      <div className="mt-4 flex items-center gap-4">
        <img src={p.images[0].src} alt="" width={80} height={100} loading="lazy" className="h-[100px] w-20 rounded-xl object-cover" />
        <p className="font-display text-[1.375rem] leading-tight">{p.name}</p>
      </div>
      <div aria-hidden="true" className="my-5 border-t-2 border-rule" />
      <p className="ruled font-hand text-[1.125rem]">
        {site.orderGreeting} I’d like to order:
        <br />
        {p.name} (No. {p.sku})
        <br />
        <mark className={`-mx-1 rounded-md px-1 text-ink transition-colors duration-500 ${step === 0 ? 'bg-butter' : 'bg-transparent'}`}>Colorway: Sage</mark>
      </p>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Chat apps">
        {(['messenger', 'instagram', 'facebook'] as const).map((k) => {
          const Icon = PLATFORM_ICON[k];
          const lit = step >= 1 && k === 'messenger';
          return (
            <li key={k} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[0.8125rem] font-semibold ring-1 ring-inset transition-colors duration-500 ${lit ? 'bg-butter ring-butter' : 'ring-rule'}`}>
              <Icon width={16} height={16} />
              {PLATFORM_NAME[k]}
            </li>
          );
        })}
      </ul>
      <AnimatePresence initial={false}>
        {step >= 2 && (
          <m.p
            initial={{ opacity: 0, scale: 1.12, rotate: -3 }}
            animate={{ opacity: 1, scale: [1.12, 0.95, 1], rotate: [-3, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="ml-auto mt-6 max-w-[88%] rounded-2xl rounded-br-md bg-periwinkle px-4 py-3 text-[0.9375rem]"
          >
            Thank you! It’s ready to go. Here’s your total.
          </m.p>
        )}
      </AnimatePresence>
    </figure>
  );
}

export function HowToOrder() {
  const [step, setStep] = useState(0);
  const wide = useMediaQuery('(min-width: 64rem)');

  return (
    <section id="how-to-order" aria-labelledby="how-title" className="page grid scroll-mt-24 gap-12 pb-[var(--spacing-section)] lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="lg:sticky lg:top-28 lg:py-10">
          {/* Below the large breakpoint the panels do not pin, so the note shows its finished state. */}
          <DemoSlip step={wide ? step : 2} />
        </div>
      </div>
      <div className="order-first lg:order-none lg:col-span-5 lg:col-start-8">
        <h2 id="how-title" className="text-section">
          How ordering works
        </h2>
        <ol className="mt-5">
          {STEPS.map((s, i) => (
            <Step key={s.title} index={i} title={s.title} text={s.text} onActive={setStep} />
          ))}
        </ol>
        <Link to="/shop" viewTransition className="btn btn-primary mt-6">
          Start with the catalog
        </Link>
      </div>
    </section>
  );
}
