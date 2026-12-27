// Generated from icons/sort-desc.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SortDesc({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 4v16m-4-4 4 4 4-4m4-11h6m-6 7h3m-3 7h1" />
    </svg>
  )
}
