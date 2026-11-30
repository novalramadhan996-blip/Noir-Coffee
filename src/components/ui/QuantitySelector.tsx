import { Minus, Plus } from 'lucide-react'
import { cn } from '@/utils/format'

interface QuantitySelectorProps {
  value: number
  min?: number
  max: number
  onChange: (next: number) => void
  label?: string
  size?: 'sm' | 'md'
}

/** Accessible stepper; input is numeric and clamped by the parent store. */
export function QuantitySelector({
  value,
  min = 1,
  max,
  onChange,
  label = 'Quantity',
  size = 'md',
}: QuantitySelectorProps) {
  const btn =
    'grid place-items-center text-ink transition-colors hover:bg-canvas disabled:opacity-35 disabled:hover:bg-transparent'
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'

  return (
    <div
      className={cn(
        'inline-flex items-stretch overflow-hidden rounded-control border border-line bg-surface',
        'transition-colors focus-within:border-accent',
      )}
    >
      <button
        type="button"
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={cn(btn, dim)}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} strokeWidth={2} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={value}
        className={cn(
          'border-x border-line bg-transparent text-center font-medium text-ink outline-none',
          size === 'sm' ? 'w-9 text-xs leading-8' : 'w-12 text-sm',
        )}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10)
          if (!Number.isNaN(n)) onChange(Math.max(min, Math.min(n, max)))
        }}
        onBlur={(e) => {
          const n = parseInt(e.target.value, 10)
          if (Number.isNaN(n) || n < min) onChange(min)
          else if (n > max) onChange(max)
        }}
      />
      <button
        type="button"
        aria-label={`Increase ${label.toLowerCase()}`}
        className={cn(btn, dim)}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} strokeWidth={2} />
      </button>
    </div>
  )
}
