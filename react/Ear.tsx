// Generated from icons/ear.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Ear({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 10a7 7 0 1 1 12 5q-2 2-3 5-3 3-6-1M9 10a3 3 0 0 1 6 0q0 2-3 4" />
    </svg>
  )
}
