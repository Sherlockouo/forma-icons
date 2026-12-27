// Generated from icons/amazon.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Amazon({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 6q7-5 8 1v7m0-5q-9-1-8 4 1 4 8-1M3 17q7 7 17 0m-3 0h4l-1 3" />
    </svg>
  )
}
