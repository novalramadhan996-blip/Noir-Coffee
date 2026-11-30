import { Star, StarHalf } from 'lucide-react'
import { formatPrice } from '@/utils/format'

/** Editorial price display with optional "from" prefix for multi-variant items. */
export function PriceDisplay({
  amount,
  from = false,
  size = 'md',
  strike,
}: {
  amount: number
  from?: boolean
  size?: 'sm' | 'md' | 'lg'
  strike?: boolean
}) {
  const cls =
    size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-lg' : 'text-sm'
  return (
    <p className="flex items-baseline gap-1.5">
      <span className={`${cls} font-serif text-ink ${strike ? 'line-through opacity-50' : ''}`}>
        {formatPrice(amount)}
      </span>
      {from && <span className="text-[0.6875rem] uppercase tracking-wider text-muted">from · 250g</span>}
    </p>
  )
}

/** Sample-data rating display (clearly labelled as such where used). */
export function RatingStars({ rating, reviewCount }: { rating: number; reviewCount?: number }) {
  const full = Math.floor(rating)
  const hasHalf = rating - full >= 0.3
  return (
    <span
      className="inline-flex items-center gap-1.5"
      aria-label={`Rated ${rating} out of 5${reviewCount !== undefined ? ` from ${reviewCount} sample reviews` : ''}`}
    >
      <span aria-hidden className="flex items-center gap-px text-accent">
        {Array.from({ length: 5 }, (_, i) =>
          i < full ? (
            <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
          ) : i === full && hasHalf ? (
            <StarHalf key={i} size={13} fill="currentColor" strokeWidth={0} />
          ) : (
            <Star key={i} size={13} strokeWidth={1.5} className="opacity-30" />
          ),
        )}
      </span>
      <span className="text-xs font-medium text-muted">
        {rating.toFixed(1)}
        {reviewCount !== undefined && <span className="hidden sm:inline"> ({reviewCount})</span>}
      </span>
    </span>
  )
}
