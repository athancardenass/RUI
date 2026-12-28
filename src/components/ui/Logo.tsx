import { Link } from 'react-router';
import { site } from '../../config/site.ts';

export function Logo({ size = 'md', className = '' }: { size?: 'md' | 'lg'; className?: string }) {
  const text = size === 'lg' ? 'text-[2.5rem] sm:text-[2.75rem]' : 'text-[1.625rem] sm:text-[1.75rem]';
  return (
    <Link to="/" viewTransition className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg leading-none no-underline ${className}`}>
      <span className="sr-only">{site.name} home</span>
      <span aria-hidden="true" className={`font-display font-normal ${text} tracking-[-0.01em]`}>
        {site.name}
      </span>
    </Link>
  );
}
