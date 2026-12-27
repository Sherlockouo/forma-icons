// Generated from icons/palette.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Palette({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3a9 9 0 0 0 0 18q3 0 2-3t3-3q4 0 4-4 0-7-9-8ZM7.5 12h.01M11 7.8h.01M16 10h.01" />
    </svg>
  )
}
