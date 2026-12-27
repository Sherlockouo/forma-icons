// Generated from icons/truck.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Truck({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 17V5h11v12H9M14 9h4l3.5 5v3H20M3.5 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0ZM15 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" />
    </svg>
  )
}
