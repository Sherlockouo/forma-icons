// Generated from icons/arrow-down.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArrowDown({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3.5v17m-7-7 6 6q1 1 2 0l6-6" />
    </svg>
  )
}
