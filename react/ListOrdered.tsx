// Generated from icons/list-ordered.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ListOrdered({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 5 5 4v5M3 15q.5-2 2.5-1 2 1-2.5 6h4M11 6h10M11 12h10M11 18h10" />
    </svg>
  )
}
