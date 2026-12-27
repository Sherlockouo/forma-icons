// Generated from icons/steam.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Steam({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M11 8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM15 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM4 16.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM3 13l6 3m2-8-3 4m8 1-4 4" />
    </svg>
  )
}
