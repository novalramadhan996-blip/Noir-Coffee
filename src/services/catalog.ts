import { PRODUCTS } from '@/data/products'
import type { Product } from '@/types'

/**
 * Catalogue service. Today it resolves from the bundled sample dataset;
 * the async signatures keep the call sites ready for a real HTTP backend
 * without touching UI code.
 */

export async function fetchProducts(): Promise<Product[]> {
  return Promise.resolve(PRODUCTS)
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  return Promise.resolve(PRODUCTS.find((p) => p.slug === slug))
}

/** Related products: same roast first, then shared categories. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const others = PRODUCTS.filter((p) => p.id !== product.id)
  const scored = others.map((p) => {
    let score = 0
    if (p.roast === product.roast) score += 2
    score += p.category.filter((c) => product.category.includes(c)).length
    if (p.featured) score += 0.5
    return { p, score }
  })
  return scored
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
    .slice(0, limit)
    .map((s) => s.p)
}
