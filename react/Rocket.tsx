// Generated from icons/rocket.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Rocket({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 12Q10 3 21 3q0 11-9 14ZM9 8H5l-2 5 5 1m8 1v4l-5 2-1-5M6 18l-3 3M15 9h.01" />
    </svg>
  )
}
