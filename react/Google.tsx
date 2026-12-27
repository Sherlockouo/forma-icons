// Generated from icons/google.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Google({ size = 24, color = 'currentColor', strokeWidth = 3.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18.5 6A9 9 0 1 0 21 12h-8" />
    </svg>
  )
}
