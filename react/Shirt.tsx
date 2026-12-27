// Generated from icons/shirt.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Shirt({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 4q3 6 6 0l6 3-2 5-2-1v10H7V11l-2 1-2-5Z" />
    </svg>
  )
}
