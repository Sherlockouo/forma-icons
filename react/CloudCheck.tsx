// Generated from icons/cloud-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudCheck({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 18a4 4 0 0 1 0-8 6.5 6.5 0 0 1 13 0q5 3 1 7M9 16l3 3 5-6" />
    </svg>
  )
}
