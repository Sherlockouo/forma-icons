// Generated from icons/calendar.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Calendar({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.5 5h11q3.5 0 3.5 3.5v9q0 3.5 -3.5 3.5h-11q-3.5 0 -3.5 -3.5v-9q0 -3.5 3.5 -3.5ZM8 3v4m8-4v4M4 10h16M8.5 15.5h.01M14 15.5h.01" />
    </svg>
  )
}
