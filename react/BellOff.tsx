// Generated from icons/bell-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BellOff({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17M5.5 7Q5 14 3 16.5h12M10 20.5q2 1 4 0M10 4a6.5 6.5 0 0 1 8.5 6v2" />
    </svg>
  )
}
