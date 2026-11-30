import { PackageOpen, SearchX, Inbox } from 'lucide-react'
import type { ReactNode } from 'react'

const ICONS = { search: SearchX, cart: Inbox, stock: PackageOpen } as const

export function EmptyState({
  icon = 'search',
  title,
  message,
  action,
}: {
  icon?: keyof typeof ICONS
  title: string
  message: string
  action?: ReactNode
}) {
  const Icon = ICONS[icon]
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface/60 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-canvas text-muted ring-1 ring-line">
        <Icon size={22} strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-5 text-xl">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{message}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
