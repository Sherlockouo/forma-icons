// Generated from icons/pause.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Pause({ size = 24, color = 'currentColor', strokeWidth = 4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 5v14M16 5v14" />
    </svg>
  )
}
