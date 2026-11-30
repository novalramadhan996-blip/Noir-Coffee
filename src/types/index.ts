/* ── Core domain models ──────────────────────────────────────────────── */

export type RoastLevel = 'Light' | 'Medium' | 'Dark'
export type WeightOption = '250g' | '1kg'
export type ProductCategory = 'Single Origin' | 'Filter' | 'Espresso'

export interface PriceByWeight {
  '250g': number
  '1kg': number
}

export interface Product {
  id: string
  slug: string
  name: string
  origin: string
  country: string
  category: ProductCategory[]
  description: string
  shortDescription: string
  flavorNotes: string[]
  process: string
  roast: RoastLevel
  altitude: string
  varietal: string
  prices: PriceByWeight
  image: string
  imageAlt: string
  stock: number
  rating: number
  reviewCount: number
  featured: boolean
  isNew: boolean
  /** ISO date — clearly labelled sample data, used for "newest" sort */
  addedAt: string
}

/* ── Cart ────────────────────────────────────────────────────────────── */

export interface CartItem {
  /** productId + weight uniquely identify a line item */
  lineId: string
  productId: string
  name: string
  image: string
  imageAlt: string
  weight: WeightOption
  unitPrice: number
  quantity: number
  stock: number
}

/* ── Checkout / Orders ───────────────────────────────────────────────── */

export type DeliveryMethodId = 'standard' | 'express'
export type PaymentMethodId = 'card' | 'bank' | 'cod'

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  postalCode: string
  country: string
}

export interface OrderLine {
  productId: string
  name: string
  image: string
  weight: WeightOption
  unitPrice: number
  quantity: number
  lineTotal: number
}

export interface Order {
  id: string
  orderNumber: string
  placedAt: string // ISO
  lines: OrderLine[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  deliveryMethod: DeliveryMethodId
  paymentMethod: PaymentMethodId
  address: ShippingAddress
  status: 'confirmed'
}

/* ── Shop filtering ──────────────────────────────────────────────────── */

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'

export interface ShopFilters {
  query: string
  categories: ProductCategory[]
  roasts: RoastLevel[]
  priceMax: number | null
  sort: SortKey
}

/* ── Toasts ──────────────────────────────────────────────────────────── */

export type ToastKind = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  kind: ToastKind
  title: string
  message?: string
}
