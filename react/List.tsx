// Generated from icons/list.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function List({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 5.5h11M9 12h11M9 18.5h11M3.5 5.5h.1M3.5 12h.1m-.1 6.5h.1" />
    </svg>
  )
}
