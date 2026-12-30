// Generated from icons/alarm-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function AlarmOff({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17" />
        <path d="M7.2 7.2a7.2 7.2 0 0 1 10.6 9.8" />
        <path d="M5.2 10.5a7.2 7.2 0 0 0 9.8 9.2" />
        <path d="M18 3.5l2.5 2.5M4 5.5l1.5-1.5" />
    </svg>
  )
}
