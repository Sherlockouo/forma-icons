// Generated from icons/hourglass.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Hourglass({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3h14M5 21h14M6 4q0 5 6 8 6 3 6 8M18 4q0 5-6 8-6 3-6 8" />
    </svg>
  )
}
