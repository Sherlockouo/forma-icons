// Generated from icons/user-shield.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function UserShield({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="9.5" cy="7.5" r="3.5" />
        <path d="M3 19.5q0-4.8 6.5-4.8 1.5 0 2.5.4" />
        <path d="M17 12l4 1.6v2.6q0 3.2-4 4.8-4-1.6-4-4.8v-2.6Z" />
    </svg>
  )
}
