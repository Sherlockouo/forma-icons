// Generated from icons/wheelchair.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Wheelchair({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.9 4.6a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0ZM9 7l1 6h7l3 6m-10-9h5m-9 1a5.5 5.5 0 1 0 8 6" />
    </svg>
  )
}
