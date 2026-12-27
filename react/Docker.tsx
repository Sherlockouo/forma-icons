// Generated from icons/docker.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Docker({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 13h14l4.5-3q0 10-11 10-6 0-7.5-7ZM6 10h.1m4 0h.1m4 0h.1M10 6h.1m4 0h.1M18 8V6" />
    </svg>
  )
}
