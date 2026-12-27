// Generated from icons/workflow.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Workflow({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3h3q2 0 2 2v2q0 2 -2 2h-3q-2 0 -2 -2v-2q0 -2 2 -2ZM16 15h3q2 0 2 2v2q0 2 -2 2h-3q-2 0 -2 -2v-2q0 -2 2 -2ZM10 6h4q4 0 4 4v5M4 13v1q0 4 4 4h1" />
    </svg>
  )
}
