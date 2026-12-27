// Generated from icons/bell-ring.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BellRing({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 11q0-6 6-6t6 6q0 4 2 5H4q2-1 2-5ZM10 20q2 2 4 0M3 7l2-4m16 4-2-4" />
    </svg>
  )
}
