// Generated from icons/npm.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Npm({ size = 24, color = 'currentColor', strokeWidth = 2.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 7h19v9H12v2H8v-2H2.5ZM6 11v5m4-5v5m4-5v5m4-5v5" />
    </svg>
  )
}
