// Generated from icons/linked-in.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function LinkedIn({ size = 24, color = 'currentColor', strokeWidth = 3.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 10v10M4 4.5h.1M10 10v10m0-6a5 5 0 0 1 10 0v6" />
    </svg>
  )
}
