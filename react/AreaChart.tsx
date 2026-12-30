// Generated from icons/area-chart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function AreaChart({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 4v13q0 3 3 3H20.5" />
        <path d="M7 16.5v-5l4-4 3.5 3 5-5.5v11.5Z" />
    </svg>
  )
}
