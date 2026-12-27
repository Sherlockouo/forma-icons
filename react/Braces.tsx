// Generated from icons/braces.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Braces({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 3q-4 0-4 5 0 4-2.5 4Q5 12 5 16q0 5 4 5M15 3q4 0 4 5 0 4 2.5 4-2.5 0-2.5 4 0 5-4 5" />
    </svg>
  )
}
