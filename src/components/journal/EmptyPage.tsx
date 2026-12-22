import type { ReactNode } from 'react';
import { Tape } from './Tape.tsx';

interface Props {
  title?: string;
  text?: string;
  /** The mark drawn inside the empty sticker outline. */
  mark: ReactNode;
  /** The way on: one or two buttons. */
  children: ReactNode;
}

/** An empty state on a journal page: a dashed outline where a sticker would go, a few words if there are any, and the way on. */
export function EmptyPage({ title, text, mark, children }: Props) {
  return (
    <div className="paper pages relative mt-5 grid max-w-3xl items-center gap-x-10 gap-y-6 px-[clamp(1.25rem,4vw,3rem)] py-[clamp(2rem,4vw,3rem)] sm:grid-cols-[9rem_minmax(0,1fr)]">
      <Tape print="dots" className="absolute -top-3 left-10 h-6 w-28 -rotate-3" />
      <span aria-hidden="true" className="grid aspect-[4/5] w-28 place-items-center rounded-card border-2 border-dashed border-cut text-ink-2 sm:w-full">
        {mark}
      </span>
      <div>
        {title && <h2 className="text-title">{title}</h2>}
        {text && <p className="mt-2 max-w-[44ch] text-ink-2">{text}</p>}
        <div className={`flex flex-wrap gap-3 ${title ? 'mt-6' : ''}`}>{children}</div>
      </div>
    </div>
  );
}
