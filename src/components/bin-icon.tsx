import { cn } from '@/lib/utils'

/** A wheelie bin drawn in `currentColor`, so a `text-*` class sets its colour. */
export function BinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 88" aria-hidden="true" className={cn('fill-current', className)}>
      <rect x="6" y="8" width="60" height="10" rx="4" />
      <rect x="28" y="2" width="16" height="8" rx="3" opacity=".7" />
      <path d="M11 20h50l-4 56a6 6 0 0 1-6 5.5H21a6 6 0 0 1-6-5.5z" />
      <path
        d="M26 30v40M36 30v40M46 30v40"
        className="stroke-white/30"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="20" cy="83" r="4.5" opacity=".85" />
      <circle cx="52" cy="83" r="4.5" opacity=".85" />
    </svg>
  )
}
