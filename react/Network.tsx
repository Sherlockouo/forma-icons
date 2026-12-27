// Generated from icons/network.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Network({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3h4q1 0 1 1v3q0 1 -1 1h-4q-1 0 -1 -1v-3q0 -1 1 -1ZM4 16h4q1 0 1 1v3q0 1 -1 1h-4q-1 0 -1 -1v-3q0 -1 1 -1ZM16 16h4q1 0 1 1v3q0 1 -1 1h-4q-1 0 -1 -1v-3q0 -1 1 -1ZM12 8v4M6 16v-4h12v4" />
    </svg>
  )
}
