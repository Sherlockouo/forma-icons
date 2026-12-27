// Generated from icons/database.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Database({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 7a8 3.8 0 1 0 16 0A8 3.8 0 1 0 4 7Zm0 0v10a8 3.8 0 0 0 16 0V7M4 12q8 7 16 0" />
    </svg>
  )
}
