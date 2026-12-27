// Generated from icons/weibo.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Weibo({ size = 24, color = 'currentColor', strokeWidth = 2.3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M15 11C21 6 12 9 11 10c3-6-2-6-7 1C-5 25 27 21 18 12Z M15 3q6-1 6 6M15 6q3 0 3 3M8.1 14.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z" />
    </svg>
  )
}
