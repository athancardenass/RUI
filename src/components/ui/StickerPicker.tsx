import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowDownUp, Check, type LucideIcon } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

interface Props<K extends string> {
  label: string;
  options: { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
  /** The mark at the start of the label. */
  icon?: LucideIcon;
}

/**
 * A choice as a sticker sheet. The label (for screen readers) names the choice; the sticker shows the current one, with a folded corner to peel;
 * opening it lays a small sheet of kiss-cut option stickers under it, and the one picked is stamped
 * onto the label. A button and a listbox: arrows, Home and End move, Enter or Space picks, Escape or
 * Tab closes.
 */
export function StickerPicker<K extends string>({ label, options, value, onChange, icon: Icon = ArrowDownUp }: Props<K>) {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  // The stamp plays when the choice changes, not when the page first shows it.
  const shown = useRef(false);
  useEffect(() => {
    shown.current = true;
  }, []);
  const current = options.find((o) => o.key === value) ?? options[0];

  // The sheet opens on the current choice, with focus on it; a press anywhere else closes it.
  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.findIndex((o) => o.key === value)));
    list.current?.focus();
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]); // value and options are read as the sheet opens

  function close(refocus: boolean) {
    setOpen(false);
    if (refocus) button.current?.focus();
  }

  function pick(i: number) {
    onChange(options[i].key);
    close(true);
  }

  function onListKey(e: KeyboardEvent) {
    const last = options.length - 1;
    if (e.key === 'ArrowDown') setActive((a) => Math.min(last, a + 1));
    else if (e.key === 'ArrowUp') setActive((a) => Math.max(0, a - 1));
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(last);
    else if (e.key === 'Enter' || e.key === ' ') pick(active);
    else if (e.key === 'Escape') close(true);
    else return;
    e.preventDefault();
  }

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(e: FocusEvent) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) close(false);
      }}
    >
      <span id={`${id}-label`} className="sr-only">
        {label}
      </span>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          e.preventDefault();
          setOpen(true);
        }}
        className="sort-label"
      >
        <Icon size={18} aria-hidden="true" className="shrink-0" />
        {/* The picked sticker is stamped onto the label: pressed down, a small tilt, then it settles. */}
        <m.span
          key={current.key}
          id={`${id}-value`}
          className="min-w-0 truncate"
          initial={reduce || !shown.current ? false : { opacity: 0 }}
          animate={reduce || !shown.current ? { opacity: 1 } : { opacity: 1, scale: [1.18, 0.92, 1], rotate: [-4, 1.5, 0] }}
          transition={{ duration: 0.38, ease: EASE }}
        >
          {current.label}
        </m.span>
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            ref={list}
            id={`${id}-list`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKey}
            className="sort-sheet paper"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, rotate: -2, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {options.map((o, i) => (
              <li
                key={o.key}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={o.key === value}
                data-active={i === active ? '' : undefined}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(i)}
                className="sort-option"
              >
                {o.label}
                {o.key === value && <Check size={16} strokeWidth={2.5} aria-hidden="true" className="shrink-0" />}
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
