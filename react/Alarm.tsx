// Generated from icons/alarm.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Alarm({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 13a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0ZM12 9v4l3 1.5M3 6l3-3m12 0 3 3M7 19l-2 2m12-2 2 2" />
    </svg>
  )
}
