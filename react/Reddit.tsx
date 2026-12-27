// Generated from icons/reddit.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Reddit({ size = 24, color = 'currentColor', strokeWidth = 2.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 12Q2 8 7 10q5-2 10 0 5-2 3 2 4 8-8 8T4 12ZM12 9l2-5 4 1M18.2 5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0ZM8 13.5h.02M16 13.5h.02M10 16.5q2 1 4 0" />
    </svg>
  )
}
