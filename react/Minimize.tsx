// Generated from icons/minimize.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Minimize({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9h4q2 0 2-2V3m6 0v4q0 2 2 2h4M3 15h4q2 0 2 2v4m6 0v-4q0-2 2-2h4" />
    </svg>
  )
}
