// Generated from icons/tag.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Tag({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6q0-3 3-3h5l9 9q1.7 1.7 0 3.4L15.4 20q-1.7 1.7-3.4 0l-9-9ZM8 8h.01" />
    </svg>
  )
}
