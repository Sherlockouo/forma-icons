// Generated from icons/tmall.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Tmall({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 5h18M12 6v6M3 10l5 3h8l5-3v10H3ZM8 16.5h.02M16 16.5h.02" />
    </svg>
  )
}
