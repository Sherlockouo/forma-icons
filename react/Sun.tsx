// Generated from icons/sun.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sun({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM12 2.5V4m0 16v1.5M2.5 12H4m16 0h1.5M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
    </svg>
  )
}
