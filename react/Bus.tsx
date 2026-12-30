// Generated from icons/bus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bus({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="4" y="4" width="16" height="14" rx="3" />
        <path d="M4.5 11.5h15M7 18v2.5M17 18v2.5" />
        <path d="M8 14.8h.01M16 14.8h.01" />
        <path d="M2.5 9v2.5M21.5 9v2.5" />
    </svg>
  )
}
