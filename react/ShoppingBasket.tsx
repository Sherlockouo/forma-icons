// Generated from icons/shopping-basket.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShoppingBasket({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10h18l-2 10H5ZM7 10l3-6m7 6-3-6M9 14v2m6-2v2" />
    </svg>
  )
}
