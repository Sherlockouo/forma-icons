// Generated from icons/shopping-cart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShoppingCart({ size = 24, color = 'currentColor', strokeWidth = 3.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 4h2q1 0 1.4 2l1.8 8q.4 1.7 2.4 1.7h7q1.9 0 2.3-1.7l1.9-6.5H7M10 20.3h.01M18 20.3h.01" />
    </svg>
  )
}
