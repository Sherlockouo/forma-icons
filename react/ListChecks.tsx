// Generated from icons/list-checks.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ListChecks({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 7l2 2 4-5M3 17l2 2 4-5M13 7h8m-8 10h8" />
    </svg>
  )
}
