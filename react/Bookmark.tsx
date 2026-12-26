// Generated from icons/bookmark.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bookmark({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.1 6.6C5.1 3.8 6.5 3 9 3h6c2.5 0 3.9.8 3.9 3.6V19c0 1.8-1 2.4-2.5 1.4L12 17.5l-4.4 2.9c-1.5 1-2.5.4-2.5-1.4Z" />
    </svg>
  )
}
