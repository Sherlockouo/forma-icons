// Generated from icons/battery.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Battery({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 6h9q3 0 3 3v6q0 3 -3 3h-9q-3 0 -3 -3v-6q0 -3 3 -3ZM21.5 10v4M8 10v4" />
    </svg>
  )
}
