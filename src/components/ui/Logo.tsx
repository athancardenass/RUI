import { Link } from 'react-router';
import { site } from '../../config/site.ts';

/**
 * PROVISIONAL text logo: "RUI" set in the display face with the umlaut as two round dot stickers.
 * To use a real logo, put it in public/brand/ and swap the inner <span> for <img src="/brand/logo.svg" alt="" />.
 */
export function Logo({ size = 'md', className = '' }: { size?: 'md' | 'lg'; className?: string }) {
  const text = size === 'lg' ? 'text-[2.75rem]' : 'text-[1.75rem]';
  return (
    <Link to="/" viewTransition className={`inline-flex items-center rounded-lg leading-none no-underline ${className}`}>
      <span className="sr-only">{site.name} home</span>
      <span aria-hidden="true" className={`font-display font-semibold ${text} tracking-[-0.01em]`}>
        R
        <span className="relative inline-block">
          U
          <span className="absolute left-1/2 top-[-0.04em] flex -translate-x-1/2 gap-[0.1em]">
            <span className="size-[max(0.17em,6px)] rounded-full bg-periwinkle ring-2 ring-ivory" />
            <span className="size-[max(0.17em,6px)] rounded-full bg-peach ring-2 ring-ivory" />
          </span>
        </span>
        I
      </span>
    </Link>
  );
}
