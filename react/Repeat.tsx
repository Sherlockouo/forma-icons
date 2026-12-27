// Generated from icons/repeat.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Repeat({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 11V9q0-3 3-3h14l-3-3m3 3-3 3m4 4v2q0 3-3 3H4l3 3m-3-3 3-3" />
    </svg>
  )
}
