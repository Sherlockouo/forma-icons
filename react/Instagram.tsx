// Generated from icons/instagram.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Instagram({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 3h6q6 0 6 6v6q0 6 -6 6h-6q-6 0 -6 -6v-6q0 -6 6 -6ZM8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM17.2 6.8h.02" />
    </svg>
  )
}
