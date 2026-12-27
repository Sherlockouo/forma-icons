// Generated from icons/cast.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Cast({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V7q0-3 3-3h12q3 0 3 3v10q0 3-3 3h-3M3 11a9 9 0 0 1 9 9M3 16a4 4 0 0 1 4 4M3 20h.01" />
    </svg>
  )
}
