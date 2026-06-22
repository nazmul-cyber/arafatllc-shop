import type { Product } from '../types'

export const DEFAULT_SOLD_MIN = 50
export const DEFAULT_SOLD_MAX = 500

function hashProductId(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  }
  return hash
}

export function getDefaultSoldCount(productId: string): number {
  const span = DEFAULT_SOLD_MAX - DEFAULT_SOLD_MIN + 1
  return DEFAULT_SOLD_MIN + (hashProductId(productId) % span)
}

export function formatSoldCount(count: number): string {
  if (count >= 1000) {
    const thousands = count / 1000
    const text =
      thousands % 1 === 0
        ? thousands.toFixed(0)
        : (Math.round(thousands * 10) / 10).toFixed(1)
    return `${text}k sold`
  }
  return `${count.toLocaleString('en-US')} sold`
}

export function resolveSoldCount(product: Pick<Product, 'id' | 'soldCount'>): number {
  if (product.soldCount != null && Number.isFinite(product.soldCount) && product.soldCount >= 0) {
    return Math.floor(product.soldCount)
  }
  return getDefaultSoldCount(product.id)
}