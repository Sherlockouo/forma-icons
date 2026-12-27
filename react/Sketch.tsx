// Generated from icons/sketch.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sketch({ size = 24, color = 'currentColor', strokeWidth = 2.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9l4-5h10l4 5-9 11ZM4 9h16M12 4 8 9l4 11 4-11Z" />
    </svg>
  )
}
