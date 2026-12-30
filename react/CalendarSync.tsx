// Generated from icons/calendar-sync.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CalendarSync({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10.5 20.5H6.5Q3 20.5 3 17V8.5Q3 5 6.5 5h11Q21 5 21 8.5V10" />
        <path d="M8 3v4m8-4v4M3.5 10H18" />
        <path d="M14.2 15.8a3.2 3.2 0 0 1 5.6-1.8M20 12.2v2h-2" />
        <path d="M19.8 18a3.2 3.2 0 0 1-5.6 1.8M14 21.4v-2h2" />
    </svg>
  )
}
