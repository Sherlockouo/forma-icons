// Generated from icons/hotel.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Hotel({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6v14m0-5h18v5m-9-5V9h6q3 0 3 3v3M6 10a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z" />
    </svg>
  )
}
