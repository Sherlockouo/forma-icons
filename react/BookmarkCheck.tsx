// Generated from icons/bookmark-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BookmarkCheck({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 21V7q0-4 4-4h6q4 0 4 4v14l-7-4ZM9 10l2 2 4-4" />
    </svg>
  )
}
