import type { ReactNode } from 'react';
import { m, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

interface Props {
  children: ReactNode;
  /** Seconds to wait before it is put down. */
  delay?: number;
  /** Resting tilt in degrees: stickers are placed by hand, never quite straight. */
  tilt?: number;
  /** Put it down on mount, as a step in a timed sequence, instead of when it scrolls into view. */
  now?: boolean;
  className?: string;
}

/**
 * Puts a sticker down: it arrives a little above the page, tilted, and is pressed flat (a small
 * squash, then it settles). Once. Under reduced motion it is simply there, at its resting tilt.
 */
export function Stick({ children, delay = 0, tilt = 0, now = false, className = '' }: Props) {
  const reduce = useReducedMotion() ?? false;
  if (reduce) {
    return (
      <div className={className} style={tilt ? { rotate: `${tilt}deg` } : undefined}>
        {children}
      </div>
    );
  }
  const down = { opacity: 1, y: 0, rotate: tilt, scale: [1.14, 0.97, 1] };
  const trigger = now ? { animate: down } : { whileInView: down, viewport: { once: true, amount: 0.35 } };
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: -26, rotate: tilt - 7, scale: 1.14 }}
      transition={{ duration: 0.55, ease: EASE, delay, opacity: { duration: 0.18, delay }, scale: { duration: 0.55, delay, times: [0, 0.7, 1], ease: 'easeOut' } }}
      {...trigger}
    >
      {children}
    </m.div>
  );
}
