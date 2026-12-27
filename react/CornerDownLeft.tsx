// Generated from icons/corner-down-left.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CornerDownLeft({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20 5v5q0 4-4 4H4m5-5-5 5 5 5" />
    </svg>
  )
}
