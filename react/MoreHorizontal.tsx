// Generated from icons/more-horizontal.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MoreHorizontal({ size = 24, color = 'currentColor', strokeWidth = 4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 12h.01M12 12h.01M19.5 12h.01" />
    </svg>
  )
}
