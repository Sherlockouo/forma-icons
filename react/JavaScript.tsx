// Generated from icons/java-script.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function JavaScript({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 4h16v16H4ZM10 10v5q0 2-3 1m10-6q-5-1-3 2l2 1q3 3-2 3" />
    </svg>
  )
}
