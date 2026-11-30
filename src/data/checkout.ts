import type { DeliveryMethodId, PaymentMethodId } from '@/types'

export interface DeliveryMethod {
  id: DeliveryMethodId
  label: string
  eta: string
  price: number
  freeOver: number | null
}

export interface PaymentMethod {
  id: PaymentMethodId
  label: string
  blurb: string
}

export const DELIVERY_METHODS: DeliveryMethod[] = [
  { id: 'standard', label: 'Standard Delivery', eta: '3–5 business days', price: 5, freeOver: 60 },
  { id: 'express', label: 'Express Delivery', eta: '1–2 business days', price: 12, freeOver: null },
]

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'card', label: 'Credit / Debit Card', blurb: 'Demo only — no card details are collected or charged.' },
  { id: 'bank', label: 'Bank Transfer', blurb: 'Demo only — a simulated transfer reference will be generated.' },
  { id: 'cod', label: 'Cash on Delivery', blurb: 'Demo only — pay the courier when your order arrives.' },
]

export const TAX_RATE = 0.08
