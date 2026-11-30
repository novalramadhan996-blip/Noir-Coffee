import { create } from 'zustand'
import type { ProductCategory, RoastLevel, SortKey } from '@/types'

/** Shop page filter state — kept out of the URL for simplicity in the demo. */
interface ShopFilterState {
  query: string
  categories: ProductCategory[]
  roasts: RoastLevel[]
  priceMax: number | null
  sort: SortKey
  setQuery: (q: string) => void
  toggleCategory: (c: ProductCategory) => void
  toggleRoast: (r: RoastLevel) => void
  setPriceMax: (v: number | null) => void
  setSort: (s: SortKey) => void
  clearAll: () => void
}

const initial = {
  query: '',
  categories: [] as ProductCategory[],
  roasts: [] as RoastLevel[],
  priceMax: null as number | null,
  sort: 'featured' as SortKey,
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

export const useShopFiltersStore = create<ShopFilterState>((set) => ({
  ...initial,
  setQuery: (query) => set({ query }),
  toggleCategory: (c) => set((s) => ({ categories: toggle(s.categories, c) })),
  toggleRoast: (r) => set((s) => ({ roasts: toggle(s.roasts, r) })),
  setPriceMax: (priceMax) => set({ priceMax }),
  setSort: (sort) => set({ sort }),
  clearAll: () => set(initial),
}))
