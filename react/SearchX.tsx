// Generated from icons/search-x.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SearchX({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.000000000000001 10.3a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0 -14.6 0ZM16 16l5 5M8 8l4.6 4.6M8 12.6 12.6 8" />
    </svg>
  )
}
