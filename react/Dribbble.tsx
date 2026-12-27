// Generated from icons/dribbble.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Dribbble({ size = 24, color = 'currentColor', strokeWidth = 2.3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM7 5q7 5 10 14M3 11q11 0 15-5M6 18q5-7 14-5" />
    </svg>
  )
}
