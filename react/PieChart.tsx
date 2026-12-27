// Generated from icons/pie-chart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PieChart({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3a9 9 0 1 0 11 11H10ZM15 3q5 1 6 6h-6Z" />
    </svg>
  )
}
