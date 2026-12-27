// Generated from icons/users-round.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function UsersRound({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8.8 7a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0ZM6 20q0-6 6-6t6 6M4 6q-3 3 0 6m16-6q3 3 0 6M2.5 18l1-2m18 2-1-2" />
    </svg>
  )
}
