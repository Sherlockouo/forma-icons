// Generated from icons/bike.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bike({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM14.5 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM6 16l5-8h5l2 8M16 8l-1-4h-3M9 5H6m2 0 4 10" />
    </svg>
  )
}
