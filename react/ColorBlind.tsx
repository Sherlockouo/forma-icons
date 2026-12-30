// Generated from icons/color-blind.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ColorBlind({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="12" cy="8.5" r="4.5" />
        <circle cx="8.5" cy="14.8" r="4.5" />
        <circle cx="15.5" cy="14.8" r="4.5" />
    </svg>
  )
}
