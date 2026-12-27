// Generated from icons/shopify.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Shopify({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 20 6 7l11-3 3 16-5 1ZM9 6q2-7 5-1m0 4q-7 1-3 4t-2 3" />
    </svg>
  )
}
