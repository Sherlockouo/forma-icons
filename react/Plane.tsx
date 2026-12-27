// Generated from icons/plane.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Plane({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3q2 0 2 5l7 5v2l-7-2v4l2 3-4-1-4 1 2-3v-4l-7 2v-2l7-5q0-5 2-5Z" />
    </svg>
  )
}
