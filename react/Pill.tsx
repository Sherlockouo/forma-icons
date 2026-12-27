// Generated from icons/pill.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Pill({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 12l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7ZM9 9l6 6" />
    </svg>
  )
}
