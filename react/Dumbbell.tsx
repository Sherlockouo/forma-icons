// Generated from icons/dumbbell.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Dumbbell({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10v4m4-8v12m10-12v12m4-8v4M7 12h10" />
    </svg>
  )
}
