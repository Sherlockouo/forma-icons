// Generated from icons/expand.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Expand({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9V6q0-3 3-3h3m6 0h3q3 0 3 3v3m0 6v3q0 3-3 3h-3m-6 0H6q-3 0-3-3v-3" />
    </svg>
  )
}
