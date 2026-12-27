// Generated from icons/link.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Link({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9.5 7.5 12 5a5 5 0 1 1 7 7l-2.5 2.5M7.5 9.5L5 12a5 5 0 1 0 7 7l2.5-2.5M9 15l6-6" />
    </svg>
  )
}
