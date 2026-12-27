// Generated from icons/key.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Key({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 8.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0ZM11.5 12.5 3 21m3-3 2.5 2.5m.5-5.5 2 2" />
    </svg>
  )
}
