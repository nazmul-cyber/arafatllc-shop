import { TrendingUp } from 'lucide-react'
import type { Product } from '../types'
import { formatSoldCount, resolveSoldCount } from '../utils/soldCount'

interface ProductSoldBadgeProps {
  product: Pick<Product, 'id' | 'soldCount'>
  className?: string
  size?: 'sm' | 'md'
}

export default function ProductSoldBadge({
  product,
  className = '',
  size = 'sm',
}: ProductSoldBadgeProps) {
  const label = formatSoldCount(resolveSoldCount(product))
  const textSize = size === 'md' ? 'text-sm' : 'text-xs'
  const iconSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold text-emerald-700 ${textSize} ${className}`}
    >
      <TrendingUp className={iconSize} aria-hidden="true" />
      {label}
    </span>
  )
}