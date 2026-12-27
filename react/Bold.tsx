// Generated from icons/bold.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bold({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 4h7a4 4 0 0 1 0 8H6Zm0 8h9a4 4 0 0 1 0 8H6Z" />
    </svg>
  )
}
