import { Pause, Play } from 'lucide-react';

/** The visible pause control every loop longer than five seconds carries. Hidden under reduced motion, where nothing loops. */
export function LoopToggle({ held, onToggle, className = '' }: { held: boolean; onToggle: () => void; className?: string }) {
  return (
    <button type="button" onClick={onToggle} aria-pressed={held} aria-label="Pause the motion" className={`icon-btn bg-ivory shadow-sticker motion-reduce:hidden ${className}`}>
      {held ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
    </button>
  );
}
