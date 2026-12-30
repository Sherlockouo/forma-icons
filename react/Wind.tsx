// Generated from icons/wind.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Wind({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5" />
        <path d="M3 13h15a2.5 2.5 0 1 1-2.5 2.5" />
        <path d="M3 18h8a2 2 0 1 1-2 2" />
    </svg>
  )
}
