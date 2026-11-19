import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { m } from 'motion/react';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  returnFocus?: RefObject<HTMLElement | null>;
  /** `top` drops a panel from the top; `side` slides one in from the right. */
  placement?: 'top' | 'side';
  children: ReactNode;
}

/** Modal panel on the native <dialog>: focus trap, Escape and inert page come from the browser. */
export function Sheet({ open, onClose, label, returnFocus, placement = 'top', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // React's autoFocus does not reach a dialog opened after mount, so focus the marked field here.
      d.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const side = placement === 'side';
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        onClose();
        returnFocus?.current?.focus();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`m-0 h-dvh max-h-none w-full max-w-none bg-transparent backdrop:bg-ink/40 ${side ? 'p-0 open:flex open:justify-end' : 'p-3 sm:p-5'}`}
    >
      {open && (
        <m.div
          initial={side ? { x: '100%' } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          // Ivory card stock: the side sheet runs off the right edge, so only its left corners are rounded.
          className={`stock relative overflow-auto p-5 sm:p-7 ${side ? 'h-full w-[calc(100%-3rem)] max-w-sm rounded-r-none' : 'mx-auto max-h-full w-full max-w-2xl'}`}
        >
          {children}
          {/* Last in DOM order so focus starts on the content; drawn top right. */}
          <button type="button" onClick={onClose} className="icon-btn absolute right-3 top-3 z-10" aria-label="Close">
            <X size={22} aria-hidden="true" />
          </button>
        </m.div>
      )}
    </dialog>
  );
}
