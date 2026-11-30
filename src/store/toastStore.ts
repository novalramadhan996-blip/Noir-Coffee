import { create } from 'zustand'
import type { Toast, ToastKind } from '@/types'

let nextId = 1

interface ToastState {
  toasts: Toast[]
  push: (t: { kind: ToastKind; title: string; message?: string }) => void
  dismiss: (id: number) => void
}

const AUTO_DISMISS_MS = 3600

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  push: ({ kind, title, message }) => {
    const id = nextId++
    set({ toasts: [...get().toasts, { id, kind, title, message }].slice(-4) })
    setTimeout(() => get().dismiss(id), AUTO_DISMISS_MS)
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}))
