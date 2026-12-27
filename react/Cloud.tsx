// Generated from icons/cloud.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Cloud({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 19a4.5 4.5 0 0 1-.9-8.9A6.5 6.5 0 0 1 19 11a4.2 4.2 0 0 1-2 8Z" />
    </svg>
  )
}
