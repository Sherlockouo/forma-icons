// Generated from icons/mute.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mute({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10.2Q3 8 5 8h1.8l4.3-3.4Q13 3 13 5.7v12.6q0 2.7-1.9 1.1L6.8 16H5q-2 0-2-2.2z" />
        <path d="m17.5 10 4 4m0-4-4 4" strokeWidth="2.9" />
    </svg>
  )
}
