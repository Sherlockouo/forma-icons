// Generated from icons/receipt.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Receipt({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 21V4l3 1.5 4-2 4 2L19 4v17l-3-1.5-4 2-4-2ZM9.5 10H15m-5.5 4H13" />
    </svg>
  )
}
