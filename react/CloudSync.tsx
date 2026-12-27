// Generated from icons/cloud-sync.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudSync({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 17a4 4 0 0 1 0-8 6.5 6.5 0 0 1 13 0M9 12v4h4m-4-1a6 6 0 1 1 2 5" />
    </svg>
  )
}
