// Generated from icons/swipe.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Swipe({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h18m-3-3 3 3-3 3M6 3 3 6l3 3m5 1v7l-4-2q-3 1 2 6h7l2-6-7-2" />
    </svg>
  )
}
