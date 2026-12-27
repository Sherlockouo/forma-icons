// Generated from icons/gauge.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Gauge({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 18a9 9 0 1 1 16 0ZM12 14l4-5M6 10l1 1m5-5v1" />
    </svg>
  )
}
