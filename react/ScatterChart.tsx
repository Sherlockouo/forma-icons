// Generated from icons/scatter-chart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScatterChart({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 4v13q0 3 3 3H20.5" />
        <circle cx="9" cy="13.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="11.5" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}
