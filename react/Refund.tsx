// Generated from icons/refund.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Refund({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 4v6h6M3.5 9A9 9 0 1 1 4 16M10 8l3 4 3-4m-6 5h6m-3 0v4" />
    </svg>
  )
}
