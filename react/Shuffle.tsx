// Generated from icons/shuffle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Shuffle({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6q5 0 9 6t9 6m-3-3 3 3-3 3M3 18q3 0 5-2.5m8-7Q18 6 21 6l-3-3m3 3-3 3" />
    </svg>
  )
}
