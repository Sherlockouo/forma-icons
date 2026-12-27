// Generated from icons/badge-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BadgeCheck({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 5q4-5 8 0 5 0 4 5 3 4-1 6-1 5-5 4-4 3-7-1-5-1-3-6-3-4 1-6Q6 5 8 5ZM8 12l2.8 2.8L16.4 9" />
    </svg>
  )
}
