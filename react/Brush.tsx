// Generated from icons/brush.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Brush({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 14 17 4q1.8-2 3.4-.4 1.6 1.6-.4 3.4l-10 8M11 16q0 6-8 4 2-1 2-4 1-6 6 0Z" />
    </svg>
  )
}
