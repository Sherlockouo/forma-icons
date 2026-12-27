// Generated from icons/sort-asc.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SortAsc({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 20V4m-4 4 4-4 4 4m4-3h1m-1 7h3m-3 7h6" />
    </svg>
  )
}
