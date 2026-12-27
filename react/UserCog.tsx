// Generated from icons/user-cog.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function UserCog({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.2 7a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0ZM3 20q0-6 7-6M13.5 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM17 11v1m0 8v1m-5-5h1m7 0h1" />
    </svg>
  )
}
