// Generated from icons/users.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Users({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.9 8a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM2.7 20q0-5 5.8-5t5.8 5M16 4.6q3.5.5 3.5 3.6T16 12m1.5 3q3.5.8 3.8 4.8" />
    </svg>
  )
}
