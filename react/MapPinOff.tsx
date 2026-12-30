// Generated from icons/map-pin-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MapPinOff({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17" />
        <path d="M8 4.2a7.5 7.5 0 0 1 11.5 6.3q0 2.5-1.5 4.7" />
        <path d="M5 8.5Q4.2 11 5.5 13.5 7.8 17.5 12 20.5q1.8-1.3 3.2-2.7" />
        <path d="M10.2 10.2a2.2 2.2 0 0 0 3.1 3.1" />
    </svg>
  )
}
