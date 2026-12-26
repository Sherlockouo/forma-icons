// Generated from icons/shopping-bag.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShoppingBag({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11q.3-3 3-3h10q2.7 0 3 3l.6 6q.3 4-3.6 4H7q-3.9 0-3.6-4zM8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  )
}
