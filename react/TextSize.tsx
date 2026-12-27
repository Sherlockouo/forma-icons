// Generated from icons/text-size.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TextSize({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h12M9 6v13M14 12h7m-3.5 0v7" />
    </svg>
  )
}
