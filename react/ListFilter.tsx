// Generated from icons/list-filter.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ListFilter({ size = 24, color = 'currentColor', strokeWidth = 3.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 5h18M6 12h12m-9 7h6" />
    </svg>
  )
}
