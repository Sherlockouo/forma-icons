// Generated from icons/toutiao.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Toutiao({ size = 24, color = 'currentColor', strokeWidth = 2.05, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 7l17-3 2 13-17 3ZM7 10l1 .5m-1 3 1 .5m4-6 2 3-2 5m-2-4 7-1m-3 2 4 2" />
    </svg>
  )
}
