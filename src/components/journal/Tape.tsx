import { m, useReducedMotion } from 'motion/react';

export type TapePrint = 'stripes' | 'candy' | 'dots' | 'check';

const UNROLL = [0.65, 0, 0.35, 1] as const;

interface Props {
  print?: TapePrint;
  /** Seconds to wait before it unrolls. */
  delay?: number;
  /** A wide strip: a larger print and a slower unroll. */
  wide?: boolean;
  /** Unroll on mount, as a step in a timed sequence, instead of when it scrolls into view. */
  now?: boolean;
  /** Position, size and tilt (Tailwind classes). Give it a height and a width. */
  className?: string;
}

/**
 * A strip of washi tape that unrolls left to right, once. Three boxes: the outer one is placed,
 * watched and shadowed; the middle one is the reveal (Chrome never reports a fully clipped element
 * as in view, so the watched box cannot be the clipped one); the inner one carries the print and
 * the torn ends. Under reduced motion the strip is simply there.
 */
export function Tape({ print = 'candy', delay = 0, wide = false, now = false, className = '' }: Props) {
  const reduce = useReducedMotion() ?? false;
  const strip = <span className={`tape tape-${print} ${wide ? 'tape-lg' : ''}`} />;
  const box = `tape-strip pointer-events-none block ${className}`;
  if (reduce) {
    return (
      <span aria-hidden="true" className={box}>
        {strip}
      </span>
    );
  }
  const variants = {
    rolled: { clipPath: 'inset(0 100% 0 0)' },
    laid: { clipPath: 'inset(0 0% 0 0)', transition: { duration: wide ? 0.9 : 0.42, ease: UNROLL, delay } },
  };
  const trigger = now ? { animate: 'laid' } : { whileInView: 'laid', viewport: { once: true, amount: 0.6 } };
  return (
    <m.span aria-hidden="true" className={box} initial="rolled" {...trigger}>
      <m.span className="block h-full" variants={variants}>
        {strip}
      </m.span>
    </m.span>
  );
}
