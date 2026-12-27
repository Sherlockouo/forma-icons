// Generated from icons/firefox.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Firefox({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 6l3 2 4-1-3 4q1 6 7 2Q18 8 12 3c12 1 12 18 0 18Q1 20 5 6Z" />
    </svg>
  )
}
