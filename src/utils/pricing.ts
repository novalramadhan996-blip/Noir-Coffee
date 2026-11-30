import type { Product, ShopFilters } from '@/types'
import { DELIVERY_METHODS, TAX_RATE } from '@/data/checkout'
import type { DeliveryMethodId } from '@/types'

/** Minimum query length before search applies. */
const MIN_QUERY = 2

/**
 * Pure product filtering — name, origin and flavor notes are searchable.
 * All active filters combine (AND across facets groups, OR within them).
 */
export function filterProducts(products: Product[], filters: ShopFilters): Product[] {
  const q = filters.query.trim().toLowerCase()

  let result = products.filter((p) => {
    if (q.length >= MIN_QUERY) {
      const haystack = [p.name, p.origin, p.country, ...p.flavorNotes, p.process]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    if (filters.categories.length > 0 && !filters.categories.some((c) => p.category.includes(c))) {
      return false
    }
    if (filters.roasts.length > 0 && !filters.roasts.includes(p.roast)) {
      return false
    }
    if (filters.priceMax !== null && p.prices['250g'] > filters.priceMax) {
      return false
    }
    return true
  })

  result = sortProducts(result, filters.sort)
  return result
}

export function sortProducts(products: Product[], sort: ShopFilters['sort']): Product[] {
  const list = [...products]
  switch (sort) {
    case 'featured':
      return list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating)
    case 'newest':
      return list.sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    case 'price-asc':
      return list.sort((a, b) => a.prices['250g'] - b.prices['250g'])
    case 'price-desc':
      return list.sort((a, b) => b.prices['250g'] - a.prices['250g'])
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating)
  }
}

export function countActiveFilters(filters: ShopFilters): number {
  return (
    (filters.query.trim().length >= MIN_QUERY ? 1 : 0) +
    filters.categories.length +
    filters.roasts.length +
    (filters.priceMax !== null ? 1 : 0)
  )
}

/* ── Cart / totals math (shared by cart page, drawer & checkout) ─────── */

export interface LineLike {
  unitPrice: number
  quantity: number
}

export function lineTotal(line: LineLike): number {
  return roundCurrency(line.unitPrice * line.quantity)
}

export function subtotalOf(lines: LineLike[]): number {
  return roundCurrency(lines.reduce((sum, l) => sum + lineTotal(l), 0))
}

export function shippingFor(subtotal: number, method: DeliveryMethodId): number {
  const m = DELIVERY_METHODS.find((d) => d.id === method) ?? DELIVERY_METHODS[0]
  if (m.freeOver !== null && subtotal >= m.freeOver) return 0
  return m.price
}

export function taxFor(subtotal: number): number {
  return roundCurrency(subtotal * TAX_RATE)
}

export function roundCurrency(n: number): number {
  return Math.round(n * 100) / 100
}
