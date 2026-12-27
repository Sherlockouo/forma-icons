// Generated from icons/toggle-right.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ToggleRight({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8.5 6h7q6 0 6 6v0q0 6 -6 6h-7q-6 0 -6 -6v-0q0 -6 6 -6ZM14.25 12a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" />
    </svg>
  )
}
