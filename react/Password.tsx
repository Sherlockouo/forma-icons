// Generated from icons/password.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Password({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.5 5h11q4 0 4 4v6q0 4 -4 4h-11q-4 0 -4 -4v-6q0 -4 4 -4ZM7 12h.01M12 12h.01M17 12h.01" />
    </svg>
  )
}
