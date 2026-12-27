// Generated from icons/utensils.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Utensils({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3v5a3.5 3.5 0 0 0 7 0V3M6.5 3v18M20 3q-5 3-5 10h5v8Z" />
    </svg>
  )
}
