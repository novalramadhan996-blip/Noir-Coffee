import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/utils/format'

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  className?: string
  autoFocus?: boolean
  /** Called with the committed query (Enter / submit). */
  onSubmit?: (v: string) => void
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search coffee, origin or tasting notes…',
  className,
  autoFocus = false,
  onSubmit,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(value)
        inputRef.current?.blur()
      }}
      className={cn('relative flex items-center', className)}
    >
      <Search
        size={16}
        strokeWidth={2}
        aria-hidden
        className="pointer-events-none absolute left-3.5 text-muted"
      />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-expanded={false}
        aria-controls="product-grid"
        aria-label="Search products"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full rounded-control border border-line bg-surface py-2.5 pl-10 pr-9 text-sm text-ink',
          'placeholder:text-muted/70 outline-none transition-colors',
          'hover:border-ink/30 focus-visible:border-accent',
          '[&::-webkit-search-cancel-button]:appearance-none',
        )}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          className="absolute right-2.5 rounded-md p-1 text-muted transition-colors hover:bg-canvas hover:text-ink"
        >
          <X size={14} />
        </button>
      )}
    </form>
  )
}
