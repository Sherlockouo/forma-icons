// Generated from icons/underline.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Underline({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3v7a6 6 0 0 0 12 0V3M4 21h16" />
    </svg>
  )
}
