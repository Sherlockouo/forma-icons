// Generated from icons/circle-dashed.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CircleDashed({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10.2 3.2a9 9 0 0 1 3.6 0" />
        <path d="M17.8 5.2a9 9 0 0 1 2.4 2.8" />
        <path d="M21 11.5a9 9 0 0 1-.8 3.6" />
        <path d="M17.8 18.8a9 9 0 0 1-3.2 1.8" />
        <path d="M10.2 20.8a9 9 0 0 1-3.6-1.4" />
        <path d="M4.2 16a9 9 0 0 1-1.2-3.5" />
        <path d="M3.8 8.2a9 9 0 0 1 2.4-3" />
    </svg>
  )
}
