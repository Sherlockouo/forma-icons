// Generated from icons/volume.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Volume({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10.2Q3 8 5 8h1.8l4.3-3.4Q13 3 13 5.7v12.6q0 2.7-1.9 1.1L6.8 16H5q-2 0-2-2.2z" />
        <path d="M16.5 9q1.6 3 0 6m3-10q3.5 7 0 14" strokeWidth="2.5" />
    </svg>
  )
}
