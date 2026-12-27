// Generated from icons/paw.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Paw({ size = 24, color = 'currentColor', strokeWidth = 3.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 16q6-11 12 0 3 6-6 4-9 2-6-4ZM3 10h.01M8.5 5h.01M15.5 5h.01M21 10h.01" />
    </svg>
  )
}
