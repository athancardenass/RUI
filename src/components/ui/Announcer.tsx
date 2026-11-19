import { useAnnouncer } from '../../store/announcer.ts';

export function Announcer() {
  const message = useAnnouncer((s) => s.message);
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {message}
    </p>
  );
}
