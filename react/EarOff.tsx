// Generated from icons/ear-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function EarOff({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3l18 18M5 10l1-3m4-3q9-2 9 9M9 19q3 4 6-1M9 10q0 2 3 4" />
    </svg>
  )
}
