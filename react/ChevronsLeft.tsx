// Generated from icons/chevrons-left.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ChevronsLeft({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M11 6 5.5 12 11 18m8-12-5.5 6 5.5 6" />
    </svg>
  )
}
