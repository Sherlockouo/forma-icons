// Generated from icons/layers.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Layers({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 7.5 11 4q1-.5 2 0l7 3.5q1.5.8 0 1.5l-7 3.5q-1 .5-2 0L4 9q-1.5-.7 0-1.5ZM3 13.5l8 4q1 .5 2 0l8-4M4 18l7 3.5q1 .5 2 0l7-3.5" />
    </svg>
  )
}
