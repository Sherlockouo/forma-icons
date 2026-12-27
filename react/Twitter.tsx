// Generated from icons/twitter.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Twitter({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M21 5l-2 1Q13 2 12 10q-5 0-9-5-1 7 4 10l-4 3q15 4 16-10Z" />
    </svg>
  )
}
