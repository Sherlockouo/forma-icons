// Generated from icons/hand.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Hand({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 13V6a1.7 1.7 0 0 1 3.4 0v5-6.5a1.7 1.7 0 0 1 3.4 0V11 6a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v5q0 7-7.5 7-5 0-10-9-1-4 4 1Z" />
    </svg>
  )
}
