// Generated from icons/glasses.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Glasses({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="7" cy="14" r="3.8" />
        <circle cx="17" cy="14" r="3.8" />
        <path d="M10.8 14q1.2-1.2 2.4 0" />
        <path d="M3.2 13.5L5.2 7.5Q5.8 6 7.5 6" />
        <path d="M20.8 13.5l-2-6Q18.2 6 16.5 6" />
    </svg>
  )
}
