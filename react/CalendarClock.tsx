// Generated from icons/calendar-clock.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CalendarClock({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 20H6q-3 0-3-3V8q0-3 3-3h11q3 0 3 3M7 3v4m9-4v4M4 10h7M11.5 16a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM16 14v2l2 1" />
    </svg>
  )
}
