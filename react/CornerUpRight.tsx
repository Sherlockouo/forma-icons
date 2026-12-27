// Generated from icons/corner-up-right.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CornerUpRight({ size = 24, color = 'currentColor', strokeWidth = 3.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 20v-7q0-5 5-5h11m-5-5 5 5-5 5" />
    </svg>
  )
}
