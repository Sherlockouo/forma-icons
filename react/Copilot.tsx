// Generated from icons/copilot.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Copilot({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 10q-2-7 4-7h8q6 0 4 7l1 6q-9 9-18 0ZM12 4q0 9-8 6m8-6q0 9 8 6M9 14v2m6-2v2" />
    </svg>
  )
}
