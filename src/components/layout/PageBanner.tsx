import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import type { Tone } from '../../types/catalog.ts';
import { Tape, type TapePrint } from '../journal/Tape.tsx';
import { linerFor } from '../../lib/liner.ts';

// The strip under a page title takes a print that stands out on that page's desk color.
const PRINT: Record<Tone, TapePrint> = { sage: 'stripes', butter: 'dots', peach: 'check', periwinkle: 'candy', ivory: 'stripes' };

/** Inner page header: the title in ink on the desk, a strip of washi unrolling under it, room for a small extra. */
export function PageBanner({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <section aria-labelledby="page-title" className="page pb-12 pt-12 sm:pb-16 sm:pt-16">
      <h1 id="page-title" className="max-w-[16ch] font-display text-page">
        {title}
      </h1>
      {/* Keyed by route, so the strip unrolls again on each page. */}
      <Tape key={pathname} now delay={0.15} print={PRINT[linerFor(pathname)]} className="mt-4 h-5 w-36 -rotate-1 sm:w-44" />
      {lead && <p className="mt-5 max-w-[48ch] text-lead">{lead}</p>}
      {children}
    </section>
  );
}
