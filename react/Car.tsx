// Generated from icons/car.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Car({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 11l3-7h12l3 7v7H3ZM4 11h16M6 18v3m12-3v3M7 14.5h.01M17 14.5h.01" />
    </svg>
  )
}
