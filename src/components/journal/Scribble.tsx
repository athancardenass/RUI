import { m, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

/** A pen arrow that draws itself on mount: a note pointing at the next page. */
export function Arrow({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <svg aria-hidden="true" width="120" height="40" viewBox="0 0 120 40" fill="none" className={className}>
      <m.path
        d="M4 30 C 40 6, 80 6, 112 22 M 100 12 L 113 22 L 99 30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      />
    </svg>
  );
}

/** A to-do box whose tick is drawn by hand when the box scrolls into view, or, given `when`, when it turns true. */
export function TickBox({ delay = 0, when, className = '' }: { delay?: number; when?: boolean; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none" className={className}>
      <rect x="3" y="3" width="34" height="34" rx="8" stroke="currentColor" strokeWidth="2.5" />
      <m.path
        d="M10 21 L 17 28 L 31 11"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        {...(when === undefined ? { whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.8 } } : { animate: { pathLength: when ? 1 : 0 } })}
        transition={{ duration: 0.45, ease: EASE, delay }}
      />
    </svg>
  );
}
