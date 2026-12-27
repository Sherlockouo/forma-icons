// Generated from icons/aws.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function AWS({ size = 24, color = 'currentColor', strokeWidth = 1.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 13l2-8 2 8M10 5l1 8 2-4 1 4 1-8M21 6c-3-3-5 1-2 3 4 2 1 5-1 3M4 17q8 6 16 0h-3m3 0-1 3" />
    </svg>
  )
}
