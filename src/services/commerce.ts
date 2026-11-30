import type {
  CartItem,
  DeliveryMethodId,
  Order,
  PaymentMethodId,
  Product,
  ShippingAddress,
  WeightOption,
} from '@/types'
import { DELIVERY_METHODS, TAX_RATE } from '@/data/checkout'
import { roundCurrency, subtotalOf } from '@/utils/pricing'

const STORAGE_KEYS = {
  cart: 'noire.cart.v1',
  orders: 'noire.orders.v1',
} as const

/* ── localStorage helpers (guarded for SSR / private mode) ──────────── */

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — cart simply won't persist */
  }
}

/* ── Cart persistence ───────────────────────────────────────────────── */

export function loadCart(): CartItem[] {
  return readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
}

export function saveCart(items: CartItem[]): void {
  writeStorage(STORAGE_KEYS.cart, items)
}

export function makeLineId(productId: string, weight: WeightOption): string {
  return `${productId}__${weight}`
}

/** Merge or create a cart line; quantity is clamped to available stock. */
export function mergeAddToCart(
  items: CartItem[],
  product: Product,
  weight: WeightOption,
  quantity: number,
): CartItem[] {
  const lineId = makeLineId(product.id, weight)
  const unitPrice = product.prices[weight]
  const existing = items.find((i) => i.lineId === lineId)

  if (existing) {
    return items.map((i) =>
      i.lineId === lineId
        ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock), unitPrice, stock: product.stock }
        : i,
    )
  }
  return [
    ...items,
    {
      lineId,
      productId: product.id,
      name: product.name,
      image: product.image,
      imageAlt: product.imageAlt,
      weight,
      unitPrice,
      quantity: Math.min(quantity, product.stock),
      stock: product.stock,
    },
  ]
}

/* ── Orders (simulated records persisted locally) ───────────────────── */

export function loadOrders(): Order[] {
  return readStorage<Order[]>(STORAGE_KEYS.orders, [])
}

export function getOrder(orderNumber: string): Order | undefined {
  return loadOrders().find((o) => o.orderNumber === orderNumber)
}

function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  const rand = Math.floor(Math.random() * 46_656)
    .toString(36)
    .toUpperCase()
    .padStart(3, '0')
  return `NR-${stamp}-${rand}`
}

export interface PlaceOrderInput {
  lines: CartItem[]
  deliveryMethod: DeliveryMethodId
  paymentMethod: PaymentMethodId
  address: ShippingAddress
}

export interface PlaceOrderResult {
  order: Order
}

/**
 * Simulated checkout service. This is intentionally NOT a real payment:
 * no card data is collected and nothing is charged. It computes totals,
 * generates a unique demo order number and persists an order record in
 * localStorage so the confirmation screen and history survive refreshes.
 * Swap this module for a fetch-based implementation when a real API exists.
 */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  // Simulate network latency of a payment provider round-trip.
  await new Promise((resolve) => setTimeout(resolve, 1400))

  const subtotal = subtotalOf(input.lines)
  const method = DELIVERY_METHODS.find((m) => m.id === input.deliveryMethod) ?? DELIVERY_METHODS[0]
  const shipping = method.freeOver !== null && subtotal >= method.freeOver ? 0 : method.price
  const tax = roundCurrency(subtotal * TAX_RATE)
  const total = roundCurrency(subtotal + shipping + tax)

  const order: Order = {
    id: crypto.randomUUID(),
    orderNumber: generateOrderNumber(),
    placedAt: new Date().toISOString(),
    status: 'confirmed',
    deliveryMethod: input.deliveryMethod,
    paymentMethod: input.paymentMethod,
    address: input.address,
    subtotal,
    shipping,
    tax,
    total,
    lines: input.lines.map((l) => ({
      productId: l.productId,
      name: l.name,
      image: l.image,
      weight: l.weight,
      unitPrice: l.unitPrice,
      quantity: l.quantity,
      lineTotal: roundCurrency(l.unitPrice * l.quantity),
    })),
  }

  const orders = loadOrders()
  writeStorage(STORAGE_KEYS.orders, [order, ...orders])

  return { order }
}
