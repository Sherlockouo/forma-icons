// Generated from icons/save.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Save({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3h9q1.5 0 2.5 1L20 6.5q1 1 1 2.5v9q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM9 4v5h6V4M8 20v-5h8v5" />
    </svg>
  )
}
