// Generated from icons/pipette.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Pipette({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 16l9-9 4 4-9 9-5 1ZM11 5l8 8M14 7l4-4 3 3-4 4" />
    </svg>
  )
}
