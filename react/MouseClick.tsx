// Generated from icons/mouse-click.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MouseClick({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 9l12 5-5 2-2 5ZM4 4l1 1M3 11H2.5M11 3v-.5M17 5l1-1M4 18l1-1" />
    </svg>
  )
}
