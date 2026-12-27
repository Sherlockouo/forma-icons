// Generated from icons/cake.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Cake({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.5 10h11q2.5 0 2.5 2.5v5q0 2.5 -2.5 2.5h-11q-2.5 0 -2.5 -2.5v-5q0 -2.5 2.5 -2.5ZM4 14q4 4 8 0 4 4 8 0M7 6v4m5-7v7m5-4v4" />
    </svg>
  )
}
