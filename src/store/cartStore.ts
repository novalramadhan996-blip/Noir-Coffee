import { create } from 'zustand'
import type { CartItem, Product, WeightOption } from '@/types'
import { loadCart, mergeAddToCart, saveCart } from '@/services/commerce'
import { useToastStore } from './toastStore'

interface CartState {
  items: CartItem[]
  isDrawerOpen: boolean
  /** Increments on each successful add — drives the header badge pop animation. */
  lastAddedAt: number
  addItem: (product: Product, weight: WeightOption, quantity?: number) => void
  updateQuantity: (lineId: string, quantity: number) => void
  removeItem: (lineId: string) => void
  clearCart: () => void
  openDrawer: () => void
  closeDrawer: () => void
}

function setItems(items: CartItem[]) {
  saveCart(items)
  return items
}

export const useCartStore = create<CartState>((set, get) => ({
  items: loadCart(),
  isDrawerOpen: false,
  lastAddedAt: 0,

  addItem: (product, weight, quantity = 1) => {
    const toast = useToastStore.getState().push
    if (product.stock <= 0) {
      toast({ kind: 'error', title: 'Out of stock', message: `${product.name} is currently unavailable.` })
      return
    }
    const current = get().items
    const lineId = `${product.id}__${weight}`
    const existing = current.find((i) => i.lineId === lineId)
    const requested = quantity + (existing?.quantity ?? 0)

    if (existing && existing.quantity >= product.stock) {
      toast({
        kind: 'error',
        title: 'Stock limit reached',
        message: `Only ${product.stock} × ${product.name} (${weight}) available.`,
      })
      return
    }
    if (requested > product.stock) {
      toast({
        kind: 'info',
        title: 'Quantity adjusted',
        message: `Reduced to ${product.stock} available for ${product.name}.`,
      })
    }
    set({ items: setItems(mergeAddToCart(current, product, weight, quantity)), lastAddedAt: Date.now() })
    toast({ kind: 'success', title: 'Added to cart', message: `${product.name} · ${weight}` })
  },

  updateQuantity: (lineId, quantity) => {
    const { items } = get()
    const line = items.find((i) => i.lineId === lineId)
    if (!line) return
    const clamped = Math.max(1, Math.min(Math.floor(quantity), line.stock))
    if (clamped !== quantity) {
      useToastStore.getState().push({
        kind: 'info',
        title: 'Quantity adjusted',
        message: `Maximum available stock is ${line.stock}.`,
      })
    }
    set({ items: setItems(items.map((i) => (i.lineId === lineId ? { ...i, quantity: clamped } : i))) })
  },

  removeItem: (lineId) => {
    const line = get().items.find((i) => i.lineId === lineId)
    set({ items: setItems(get().items.filter((i) => i.lineId !== lineId)) })
    if (line) {
      useToastStore.getState().push({ kind: 'info', title: 'Removed from cart', message: line.name })
    }
  },

  clearCart: () => set({ items: setItems([]) }),
  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
}))

export const selectCartCount = (s: CartState) => s.items.reduce((n, i) => n + i.quantity, 0)
export const selectSubtotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
