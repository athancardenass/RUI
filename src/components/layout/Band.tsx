import type { HTMLAttributes, ReactNode } from 'react';
import type { Tone } from '../../types/catalog.ts';

interface Props extends HTMLAttributes<HTMLElement> {
  /** The page's paper color; text tokens follow it. */
  tone: Tone | 'ivory';
  children: ReactNode;
}

/** A colored divider page of the journal, inset from the desk's edges; text tokens follow its color. */
export function Band({ tone, className = '', children, ...rest }: Props) {
  return (
    <section {...rest} className="mx-auto w-full max-w-[1440px] px-[var(--spacing-gutter)]">
      <div data-liner={tone} className={`pages bg-liner ${className}`}>
        {children}
      </div>
    </section>
  );
}
