import type { Availability } from '../../types/catalog.ts';

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  'in-stock': 'In stock',
  'low-stock': 'Only a few left',
  'sold-out': 'Sold out',
  preorder: 'Pre-order',
};

const STYLE: Record<Availability, string> = {
  'in-stock': 'tone-sage',
  'low-stock': 'tone-butter',
  'sold-out': 'tone-ivory',
  preorder: 'tone-periwinkle',
};

export function AvailabilityTag({ availability, className = '' }: { availability: Availability; className?: string }) {
  return <span className={`tag ${STYLE[availability]} ${className}`}>{AVAILABILITY_LABEL[availability]}</span>;
}
