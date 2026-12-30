// Generated from icons/vote.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Vote({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 13.5l2.5-9.5h11L20 13.5" />
        <path d="M3 13.5h18v4.5q0 2.5-2.5 2.5h-13Q3 20.5 3 18Z" />
        <path d="M9 9.5l2 2 4-4" />
    </svg>
  )
}
