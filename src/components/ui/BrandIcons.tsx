import type { JSX, SVGProps } from 'react';
import type { Platform } from '../../lib/order.ts';

// Simple outline marks drawn to sit beside Lucide icons (24 grid, 2px stroke).
// Lucide no longer ships brand marks, so these three are drawn here.
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  focusable: false,
};

export const InstagramIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5.5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.3 6.7h.01" strokeWidth="2.6" />
  </svg>
);

export const FacebookIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p} aria-hidden="true">
    <path d="M16.5 3.5h-2.6a4.4 4.4 0 0 0-4.4 4.4v2.6H7v3.7h2.5v6.3h3.7v-6.3h2.6l.7-3.7h-3.3V8.4a1 1 0 0 1 1-1h2.3Z" />
  </svg>
);

export const MessengerIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p} aria-hidden="true">
    <path d="M12 3.2c-4.9 0-8.8 3.6-8.8 8.2 0 2.5 1.2 4.7 3.1 6.2v3.2l2.9-1.6c.9.3 1.8.4 2.8.4 4.9 0 8.8-3.6 8.8-8.2S16.9 3.2 12 3.2Z" />
    <path d="m7.6 13.7 3-3.3 2.3 2 3.5-3.5" />
  </svg>
);

export const PLATFORM_ICON: Record<Platform, (p: SVGProps<SVGSVGElement>) => JSX.Element> = {
  messenger: MessengerIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

export const PLATFORM_NAME: Record<Platform, string> = {
  messenger: 'Messenger',
  instagram: 'Instagram',
  facebook: 'Facebook',
};
