// Generated from icons/incognito.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Incognito({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 11.5h18" />
        <path d="M6.5 11.5l1.8-6q.5-1.5 2-1.2L12 5l1.7-.7q1.5-.3 2 1.2l1.8 6" />
        <circle cx="8" cy="16.5" r="2.8" />
        <circle cx="16" cy="16.5" r="2.8" />
        <path d="M10.8 16.5h2.4" />
    </svg>
  )
}
