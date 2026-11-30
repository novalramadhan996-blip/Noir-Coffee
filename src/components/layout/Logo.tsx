import { Link } from 'react-router-dom'
import { Coffee } from 'lucide-react'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="NOIRÉ — home"
      className="group flex items-center gap-2.5 rounded-md"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink text-canvas transition-transform duration-300 group-hover:-rotate-6">
        <Coffee size={16} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="font-serif text-[1.4rem] leading-none tracking-[0.06em] text-ink">
        NOIR<span lang="fr">É</span>
      </span>
      {!compact && (
        <span className="ml-2 hidden border-l border-line pl-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-muted lg:block">
          Specialty Coffee
        </span>
      )}
    </Link>
  )
}
