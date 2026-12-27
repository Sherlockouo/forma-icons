// Generated from icons/bell.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bell({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 10a6.5 6.5 0 0 1 13 0q0 4 2.2 6.5H3.3Q5.5 14 5.5 10ZM10 20.5q2 1 4 0" />
    </svg>
  )
}
