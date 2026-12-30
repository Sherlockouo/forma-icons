// Generated from icons/disc.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Disc({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="12" cy="12" r="8.8" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M7.5 8.5a5.8 5.8 0 0 1 4.5-2.1" />
        <path d="M16.5 15.5a5.8 5.8 0 0 1-4.5 2.1" />
    </svg>
  )
}
