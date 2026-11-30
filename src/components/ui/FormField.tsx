import { forwardRef, useId } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/utils/format'

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string | null
  hint?: string
}

/** Labelled input with accessible error messaging (aria-invalid + describedby). */
export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(function FormField(
  { label, error, hint, id, className, required, ...rest },
  ref,
) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const errorId = `${fieldId}-error`
  const hintId = `${fieldId}-hint`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={fieldId} className="text-xs font-semibold tracking-wide text-ink">
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-accent">
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(error && errorId, hint && !error && hintId) || undefined}
        className={cn(
          'w-full rounded-control border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70',
          'transition-colors duration-150 outline-none',
          error
            ? 'border-error focus-visible:outline-error'
            : 'border-line hover:border-ink/30 focus-visible:border-accent',
        )}
        {...rest}
      />
      {error ? (
        <p id={errorId} role="alert" className="flex items-center gap-1 text-xs font-medium text-error">
          <AlertCircle size={12} aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
})
