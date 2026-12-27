// Generated from icons/threads.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Threads({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20 8Q18 3 12 3q-8 0-8 9t8 9c10 0 11-10 1-10-7 0-6 7 0 5 5-2 1-8-3-8q-1 0-2 1" />
    </svg>
  )
}
