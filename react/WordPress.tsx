// Generated from icons/word-press.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function WordPress({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM5 8l4 10 3-8 3 8 3-11M10 8h3" />
    </svg>
  )
}
