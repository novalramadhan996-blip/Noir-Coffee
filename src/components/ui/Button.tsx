import { cn } from '@/utils/format'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

import { Loader2 } from 'lucide-react'

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-all duration-200 select-none',
        'disabled:pointer-events-none disabled:opacity-55',
        size === 'sm' && 'px-3.5 py-2 text-xs',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3.5 text-sm',
        variant === 'primary' &&
          'bg-ink text-canvas hover:bg-coffee active:scale-[0.985] shadow-soft',
        variant === 'secondary' &&
          'border border-line bg-surface text-ink hover:border-ink/40 hover:bg-canvas active:scale-[0.985]',
        variant === 'ghost' && 'text-ink hover:bg-ink/[0.05] active:scale-[0.985]',
        variant === 'danger' && 'text-error hover:bg-error/10',
        className,
      )}
      {...rest}
    >
      {loading && <Loader2 size={15} className="animate-spin" aria-hidden />}
      {children}
    </button>
  )
}
