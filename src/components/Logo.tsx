import { useId } from 'react';

/**
 * Brand mark: a lowercase "d" (for Dhanashree) with a small spark on its stem
 * for AI, set in a rosé-to-coffee gradient tile.
 */
export default function Logo({ className = 'h-9 w-9 sm:h-10 sm:w-10' }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`shrink-0 drop-shadow-sm transition-transform duration-300 group-hover:scale-105 ${className}`}>
      <defs>
        <linearGradient id={id} x1="4" y1="44" x2="44" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8f4f49" />
          <stop offset=".55" stopColor="#b5736b" />
          <stop offset="1" stopColor="#a68370" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#${id})`} />
      <circle cx="20.5" cy="28" r="8.5" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M29 37V11" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M37 7.5c.5 2.6 1.4 3.5 4 4-2.6.5-3.5 1.4-4 4-.5-2.6-1.4-3.5-4-4 2.6-.5 3.5-1.4 4-4z" fill="#fdf7f4" />
    </svg>
  );
}
