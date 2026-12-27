// Generated from icons/stamp.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Stamp({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 20h16M5 16q0-4 4-4V9a4 4 0 1 1 6 0v3q4 0 4 4Z" />
    </svg>
  )
}
