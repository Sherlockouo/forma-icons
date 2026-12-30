// Generated from icons/users-plus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function UsersPlus({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="8" cy="7.5" r="3" />
        <path d="M2.8 19.5q0-4.5 5.2-4.5t5.2 4.5" />
        <path d="M13.2 5.2a2.8 2.8 0 0 1 1.8 5.2" />
        <path d="M18.5 13v6.5M15.2 16.2h6.5" />
    </svg>
  )
}
