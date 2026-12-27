// Generated from icons/phone.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Phone({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 3h4l2 5-2.5 2.5q2 4 6 6L16 14l5 2v4q0 1.5-3 1Q4 18 3 6q-.2-3 1-3Z" />
    </svg>
  )
}
