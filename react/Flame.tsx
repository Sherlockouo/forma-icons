// Generated from icons/flame.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Flame({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3q7 4 6 10l3-4q5 11-7 12Q0 20 6 9l2 3q3-4 2-9Z" />
    </svg>
  )
}
