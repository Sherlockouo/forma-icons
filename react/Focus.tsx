// Generated from icons/focus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Focus({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V6q0-3 3-3h2m8 0h2q3 0 3 3v2m0 8v2q0 3-3 3h-2M8 21H6q-3 0-3-3v-2M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z" />
    </svg>
  )
}
