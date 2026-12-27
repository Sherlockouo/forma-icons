// Generated from icons/strikethrough.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Strikethrough({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M17 6q-2-3-6-2-5 1-4 4M3 12h18M7 18q2 3 6 2 5-1 4-4" />
    </svg>
  )
}
