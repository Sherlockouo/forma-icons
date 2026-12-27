// Generated from icons/netflix.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Netflix({ size = 24, color = 'currentColor', strokeWidth = 4.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 20V4l12 16V4" />
    </svg>
  )
}
