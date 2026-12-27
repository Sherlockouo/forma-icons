// Generated from icons/unlink.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Unlink({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 8l3-3a4.2 4.2 0 0 1 6 6l-3 3M8 10l-3 3a4.2 4.2 0 0 0 6 6l3-3M3 4l3 3m12 10 3 3" />
    </svg>
  )
}
