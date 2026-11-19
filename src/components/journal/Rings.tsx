// The binding. The desk shows through each punched hole, so the holes take the liner color.
const HOLE = 'absolute size-3.5 rounded-full bg-liner shadow-hole';

/** From lg the journal lies open: rings cross the spine, through a hole in each page. */
export function SpineRings({ count = 7 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-[9%] left-1/2 z-20 hidden w-12 -translate-x-1/2 flex-col justify-between lg:flex">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="relative block h-3.5">
          <span className={`${HOLE} left-0 top-0`} />
          <span className={`${HOLE} right-0 top-0`} />
          <span className="absolute inset-x-[5px] top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-ink" />
        </span>
      ))}
    </div>
  );
}

/** Below lg the journal is a top-bound pad: the rings come over its top edge. */
export function TopRings({ count = 9 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[8%] -top-3 z-20 flex justify-between lg:hidden">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="relative block h-8 w-3.5">
          <span className={`${HOLE} bottom-0 left-0`} />
          <span className="absolute left-1/2 top-0 h-[1.55rem] w-[5px] -translate-x-1/2 rounded-full bg-ink" />
        </span>
      ))}
    </div>
  );
}
