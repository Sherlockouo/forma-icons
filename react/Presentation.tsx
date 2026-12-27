// Generated from icons/presentation.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Presentation({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 4h14q2 0 2 2v8q0 2 -2 2h-14q-2 0 -2 -2v-8q0 -2 2 -2ZM12 16v5m-4 0 4-3 4 3M7 12l3-3 3 2 4-4" />
    </svg>
  )
}
