// Generated from icons/forward.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Forward({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M14 5l7 7-7 7v-4q-7-1-11 3Q4 9 14 9Z" />
    </svg>
  )
}
