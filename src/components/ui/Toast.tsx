import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useToastStore } from '@/store/toastStore'
import type { Toast } from '@/types'

const KIND_STYLES: Record<Toast['kind'], string> = {
  success: 'border-success/40 bg-surface text-ink',
  error: 'border-error/40 bg-surface text-ink',
  info: 'border-line bg-surface text-ink',
}

function ToastCard({ toast }: { toast: Toast }) {
  const dismiss = useToastStore((s) => s.dismiss)
  return (
    <div
      role="status"
      className={`animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3 shadow-lift ${KIND_STYLES[toast.kind]}`}
    >
      <span
        aria-hidden
        className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
          toast.kind === 'success' ? 'bg-success' : toast.kind === 'error' ? 'bg-error' : 'bg-accent'
        }`}
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold leading-tight">{toast.title}</p>
        {toast.message && <p className="mt-0.5 truncate text-xs text-muted">{toast.message}</p>}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss notification"
        className="-mr-1 rounded-md p-1 text-muted transition-colors hover:bg-canvas hover:text-ink"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  )
}

/** Screen-reader announcements + visual toast stack. */
export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts)
  const liveRef = useRef<HTMLDivElement>(null)

  // Announce the latest toast for assistive tech.
  useEffect(() => {
    const last = toasts[toasts.length - 1]
    if (last && liveRef.current) {
      liveRef.current.textContent = `${last.title}. ${last.message ?? ''}`
    }
  }, [toasts])

  return (
    <>
      <div ref={liveRef} className="sr-only" aria-live="polite" aria-atomic="true" />
      <div
        aria-hidden={!toasts.length}
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] mx-auto flex w-fit flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} />
        ))}
      </div>
    </>
  )
}
