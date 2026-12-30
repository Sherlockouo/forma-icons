// Generated from icons/euro.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Euro({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18.5 6.8a7.5 7.5 0 1 0 0 10.4" />
        <path d="M4 10h9.5M4 14h9.5" />
    </svg>
  )
}
