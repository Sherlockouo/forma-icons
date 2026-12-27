// Generated from icons/import.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Import({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11v7q0 3 3 3h10q3 0 3-3v-4M4 4h6q4 0 4 4v6m-4-4 4 4 4-4" />
    </svg>
  )
}
