// Generated from icons/python.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Python({ size = 24, color = 'currentColor', strokeWidth = 2.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 7V5q0-2 5-2t5 2v4q0 3-3 3h-4q-3 0-3 3v4q0 2 5 2t5-2v-2M11 8H6q-4 0-3 7m10 1h5q4 0 3-7M11 5.7h.02M13 18.3h.02" />
    </svg>
  )
}
