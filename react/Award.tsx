// Generated from icons/award.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Award({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0ZM8 14l-2 7 6-2 6 2-2-7" />
    </svg>
  )
}
