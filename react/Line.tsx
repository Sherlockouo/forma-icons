// Generated from icons/line.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Line({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 21l1-3C0 17-1 4 12 4s12 11-2 17ZM7 10v3h2m3-3v3m3 0v-3l2 3" />
    </svg>
  )
}
