// Generated from icons/shield-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShieldOff({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17" />
        <path d="M9 4.2L12 3l7.5 3v5q0 2.6-1.2 4.8" />
        <path d="M4.5 8.5V11q0 6.5 7.5 9.8q2.2-1 3.8-2.4" />
    </svg>
  )
}
