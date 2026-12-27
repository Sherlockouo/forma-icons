// Generated from icons/umbrella.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Umbrella({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 8 0 0 1 18 0ZM12 12v6a2.8 2.8 0 0 0 5.6 0" />
    </svg>
  )
}
