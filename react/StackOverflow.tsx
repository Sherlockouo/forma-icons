// Generated from icons/stack-overflow.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function StackOverflow({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 16v5h16v-5M8 17h8M8 13l8 1M10 9l7 3M13 5l6 5m-2-7 4 5" />
    </svg>
  )
}
