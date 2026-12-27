// Generated from icons/code.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Code({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="m7 6-4 5q-.8 1 0 2l4 5m10-12 4 5q.8 1 0 2l-4 5M14 4l-4 16" />
    </svg>
  )
}
