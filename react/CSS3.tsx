// Generated from icons/css3.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CSS3({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 3h16l-2 16-6 2-6-2ZM8 7h8l-1 8-3 1-3-1m1-4h5" />
    </svg>
  )
}
