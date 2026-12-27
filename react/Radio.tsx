// Generated from icons/radio.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Radio({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0ZM7 8q-3 4 0 8m10-8q3 4 0 8M4.5 5q-4.5 7 0 14M19.5 5q4.5 7 0 14" />
    </svg>
  )
}
