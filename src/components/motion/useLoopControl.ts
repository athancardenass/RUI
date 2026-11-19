import { useState, type FocusEvent, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * A motion loop that behaves: it runs only while on screen, stops while hovered or focused,
 * stops for good under reduced motion, and can be paused with a visible control (WCAG 2.2.2).
 */
export function useLoopControl(ref: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion() ?? false;
  const seen = useInView(ref, { amount: 0.25 });
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [held, setHeld] = useState(false);
  return {
    reduce,
    held,
    running: seen && !hover && !focus && !held && !reduce,
    toggle: () => setHeld((h) => !h),
    bind: {
      onPointerEnter: () => setHover(true),
      onPointerLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: (e: FocusEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      },
    },
  };
}
